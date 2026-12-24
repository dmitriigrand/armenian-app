import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { handleScanRequest } from "../functions/scan-handler.mjs";
import { handleAuthRequest } from "../functions/auth-handler.mjs";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const localRateLimitValues = new Map();
const localUserDataValues = new Map();
const localRateLimitStore = {
  prepare(sql) {
    return {
      bind(key, limit, expiresAt, now) {
        return {
          async run() {
            if (sql.startsWith("DELETE")) {
              for (const [storedKey, value] of localRateLimitValues) {
                if (value.expiresAt <= key) localRateLimitValues.delete(storedKey);
              }
              return { success: true };
            }
            return { success: true };
          },
          async first() {
            const current = localRateLimitValues.get(key);
            if (current && current.expiresAt > now && current.count >= limit) return null;
            const count = current && current.expiresAt > now ? current.count + 1 : 1;
            localRateLimitValues.set(key, { count, expiresAt: current && current.expiresAt > now ? current.expiresAt : expiresAt });
            return { count };
          }
        };
      }
    };
  }
};
const mimeTypes = {
  ".css": "text/css; charset=utf-8", ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".png": "image/png",
  ".svg": "image/svg+xml", ".webmanifest": "application/manifest+json", ".webp": "image/webp"
};

async function loadLocalSecrets() {
  const env = { ...process.env };
  try {
    const lines = (await readFile(resolve(root, ".dev.vars"), "utf8")).split(/\r?\n/u);
    for (const line of lines) {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/u);
      if (match && !env[match[1]]) env[match[1]] = match[2].replace(/^(["'])(.*)\1$/u, "$2");
    }
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  return env;
}

const localEnvironment = await loadLocalSecrets();

const server = createServer(async (request, response) => {
  const url = new URL(request.url, "http://127.0.0.1");
  if (url.pathname === "/api/scan") {
    const chunks = [];
    let total = 0;
    for await (const chunk of request) {
      total += chunk.length;
      if (total > 6 * 1024 * 1024) {
        response.writeHead(413, { "content-type": "application/json; charset=utf-8" }).end(JSON.stringify({ error: "Запрос слишком большой." }));
        return;
      }
      chunks.push(chunk);
    }
    const localRequest = new Request(`http://127.0.0.1${url.pathname}`, {
      method: request.method,
      headers: { "content-type": request.headers["content-type"] || "application/json" },
      body: request.method === "GET" || request.method === "HEAD" ? undefined : Buffer.concat(chunks)
    });
    const result = await handleScanRequest(localRequest, { ...localEnvironment, SCAN_LIMITS_DB: localRateLimitStore });
    response.writeHead(result.status, Object.fromEntries(result.headers));
    response.end(await result.text());
    return;
  }
  if (url.pathname.startsWith("/api/auth/")) {
    const chunks = [];
    let total = 0;
    for await (const chunk of request) {
      total += chunk.length;
      if (total > 132 * 1024) {
        response.writeHead(413, { "content-type": "application/json; charset=utf-8" }).end(JSON.stringify({ error: "Запрос слишком большой." }));
        return;
      }
      chunks.push(chunk);
    }
    const localRequest = new Request(`http://127.0.0.1${url.pathname}${url.search}`, {
      method: request.method,
      headers: { "content-type": request.headers["content-type"] || "application/json", cookie: request.headers.cookie || "" },
      body: request.method === "GET" || request.method === "HEAD" ? undefined : Buffer.concat(chunks)
    });
    const result = await handleAuthRequest(localRequest, { ...localEnvironment, USER_DATA_STORE: localUserDataValues });
    response.writeHead(result.status, Object.fromEntries(result.headers));
    response.end(await result.text());
    return;
  }

  let requestedPath = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname);
  let filePath = resolve(root, `.${requestedPath}`);
  if (filePath !== root && !filePath.startsWith(`${root}${sep}`)) {
    response.writeHead(403).end("Forbidden");
    return;
  }
  try {
    const contents = await readFile(filePath);
    const headers = { "content-type": mimeTypes[extname(filePath)] || "application/octet-stream" };
    if (extname(filePath) === ".html") headers["cross-origin-opener-policy"] = "same-origin-allow-popups";
    response.writeHead(200, headers);
    response.end(contents);
  } catch {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" }).end("Not found");
  }
});

const port = Number(process.env.PORT || 8788);
server.listen(port, "127.0.0.1", () => {
  console.log(`Армянский АБВ локально: http://127.0.0.1:${port}/ (PID ${process.pid})`);
  if (!localEnvironment.GOOGLE_CLOUD_API_KEY) console.log("Для OCR и перевода добавь GOOGLE_CLOUD_API_KEY в .dev.vars.");
  if (!localEnvironment.GOOGLE_CLIENT_ID || !localEnvironment.AUTH_SESSION_SECRET) console.log("Для входа через Google добавь GOOGLE_CLIENT_ID и AUTH_SESSION_SECRET в .dev.vars.");
});
