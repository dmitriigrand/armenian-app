import assert from "node:assert/strict";
import test from "node:test";
import { handleScanRequest } from "../functions/scan-handler.mjs";

function request(body, method = "POST") {
  return new Request("http://localhost/api/scan", {
    method,
    headers: { "content-type": "application/json" },
    body: method === "GET" ? undefined : JSON.stringify(body)
  });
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
    { GOOGLE_CLOUD_API_KEY: "local-test-key" },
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
    { GOOGLE_CLOUD_API_KEY: "local-test-key" },
    async () => { fetchCount += 1; return Response.json({ responses: [{}] }); }
  );
  assert.equal(response.status, 422);
  assert.equal(fetchCount, 1);
});
