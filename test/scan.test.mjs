import assert from "node:assert/strict";
import test from "node:test";
import { handleScanRequest } from "../functions/scan-handler.mjs";
import { checkScanRateLimit } from "../functions/scan-rate-limit.mjs";

function request(body, method = "POST") {
  return new Request("http://localhost/api/scan", {
    method,
    headers: { "content-type": "application/json" },
    body: method === "GET" ? undefined : JSON.stringify(body)
  });
}

function rateLimitStore() {
  const values = new Map();
  return {
    prepare(sql) {
      return {
        bind(key, limit, expiresAt, now) {
          return {
            async run() {
              if (sql.startsWith("DELETE")) {
                for (const [storedKey, value] of values) {
                  if (value.expiresAt <= key) values.delete(storedKey);
                }
                return { success: true };
              }
              return { success: true };
            },
            async first() {
              const current = values.get(key);
              if (current && current.expiresAt > now && current.count >= limit) return null;
              const count = current && current.expiresAt > now ? current.count + 1 : 1;
              values.set(key, { count, expiresAt: current && current.expiresAt > now ? current.expiresAt : expiresAt });
              return { count };
            }
          };
        }
      };
    }
  };
}

test("scan route validates method, credentials, image type, and payload size", async () => {
  assert.equal((await handleScanRequest(request({}, "GET"), {})).status, 405);
  assert.equal((await handleScanRequest(request({}), {})).status, 503);
  assert.equal((await handleScanRequest(request({ imageBase64: "YQ==", mimeType: "text/plain" }), { GOOGLE_CLOUD_API_KEY: "x" })).status, 400);
  assert.equal((await handleScanRequest(request({ imageBase64: "a".repeat(6_000_000), mimeType: "image/jpeg" }), { GOOGLE_CLOUD_API_KEY: "x" })).status, 413);
});

test("scan route runs Armenian OCR, translates text and words, and returns dictionary entries", async () => {
  const calls = [];
  const fetchMock = async (url, options) => {
    calls.push({ url, options });
    if (url.includes("vision.googleapis.com")) {
      return Response.json({ responses: [{ fullTextAnnotation: { text: "Բարև, աշխարհ։ և" } }] });
    }
    return Response.json({ data: { translations: ["Привет, мир и", "Привет", "мир", "и"].map((translatedText) => ({ translatedText })) } });
  };
  const response = await handleScanRequest(
    request({ imageBase64: "aGVsbG8=", mimeType: "image/jpeg" }),
    { GOOGLE_CLOUD_API_KEY: "local-test-key", SCAN_LIMITS_DB: rateLimitStore() },
    fetchMock
  );
  const payload = await response.json();
  assert.equal(response.status, 200);
  assert.equal(payload.recognizedText, "Բարև, աշխարհ։ և");
  assert.equal(payload.textTranslation, "Привет, мир и");
  assert.deepEqual(payload.words, [
    { word: "Բարև", translation: "Привет" },
    { word: "աշխարհ", translation: "мир" },
    { word: "և", translation: "и" }
  ]);
  assert.equal(calls.length, 2);
  assert.match(calls[0].url, /vision\.googleapis\.com/u);
  assert.equal(calls[0].options.headers["x-goog-api-key"], "local-test-key");
  assert.doesNotMatch(calls[0].url, /key=/u);
  assert.deepEqual(JSON.parse(calls[0].options.body).requests[0].imageContext.languageHints, ["hy"]);
  assert.match(calls[1].url, /translation\.googleapis\.com/u);
  assert.equal(calls[1].options.headers["x-goog-api-key"], "local-test-key");
  assert.deepEqual(JSON.parse(calls[1].options.body).q, ["Բարև, աշխարհ։ և", "Բարև", "աշխարհ", "և"]);
});

test("scan route reports photos without recognized text without calling translation", async () => {
  let fetchCount = 0;
  const response = await handleScanRequest(
    request({ imageBase64: "aGVsbG8=", mimeType: "image/jpeg" }),
    { GOOGLE_CLOUD_API_KEY: "local-test-key", SCAN_LIMITS_DB: rateLimitStore() },
    async () => { fetchCount += 1; return Response.json({ responses: [{}] }); }
  );
  assert.equal(response.status, 422);
  assert.equal(fetchCount, 1);
});

test("scan route limits each client to five valid scan attempts per minute", async () => {
  const store = rateLimitStore();
  const env = { GOOGLE_CLOUD_API_KEY: "local-test-key", SCAN_LIMITS_DB: store };
  const headers = { "content-type": "application/json", "cf-connecting-ip": "203.0.113.8" };
  let fetchCount = 0;
  const fetchMock = async () => {
    fetchCount += 1;
    return Response.json({ responses: [{}] });
  };
  const send = () => handleScanRequest(new Request("http://localhost/api/scan", {
    method: "POST", headers, body: JSON.stringify({ imageBase64: "aGVsbG8=", mimeType: "image/jpeg" })
  }), env, fetchMock);

  for (let index = 0; index < 5; index += 1) assert.equal((await send()).status, 422);
  const blocked = await send();
  assert.equal(blocked.status, 429);
  assert.ok(Number(blocked.headers.get("retry-after")) > 0);
  assert.equal(fetchCount, 5);
});

test("scan route fails closed if the Cloudflare D1 rate-limit binding is missing", async () => {
  const response = await handleScanRequest(
    request({ imageBase64: "aGVsbG8=", mimeType: "image/jpeg" }),
    { GOOGLE_CLOUD_API_KEY: "local-test-key" },
    async () => { throw new Error("Google API should not be called"); }
  );
  assert.equal(response.status, 503);
});

test("scan limiter enforces the per-IP daily ceiling", async () => {
  const store = rateLimitStore();
  for (let index = 0; index < 30; index += 1) {
    const result = await checkScanRateLimit(
      new Request("https://example.test/api/scan", { headers: { "cf-connecting-ip": "203.0.113.12" } }),
      store,
      Date.UTC(2026, 0, 1) + index * 60_000
    );
    assert.equal(result.allowed, true);
  }
  const blocked = await checkScanRateLimit(
    new Request("https://example.test/api/scan", { headers: { "cf-connecting-ip": "203.0.113.12" } }),
    store,
    Date.UTC(2026, 0, 1) + 30 * 60_000
  );
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfter > 0);
});

test("scan limiter enforces the global 100-scan daily ceiling", async () => {
  const store = rateLimitStore();
  const now = Date.UTC(2026, 0, 1);
  for (let index = 0; index < 100; index += 1) {
    const result = await checkScanRateLimit(
      new Request("https://example.test/api/scan", { headers: { "cf-connecting-ip": `198.51.100.${index + 1}` } }),
      store,
      now
    );
    assert.equal(result.allowed, true);
  }
  const blocked = await checkScanRateLimit(
    new Request("https://example.test/api/scan", { headers: { "cf-connecting-ip": "198.51.100.200" } }),
    store,
    now
  );
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.retryAfter, 86_400);
});
