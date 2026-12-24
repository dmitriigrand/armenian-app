const SESSION_COOKIE = "armenian_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 14;
const USER_DATA_KEYS = new Set([
  "ayb-course-v4", "ayb-reading-series-v3", "ayb-custom-phrasebook-v1", "ayb-custom-phrasebook-categories-v1"
]);
const MAX_USER_DATA_BYTES = 128 * 1024;

function json(payload, status = 200, headers = {}) {
  return new Response(JSON.stringify(payload), { status, headers: {
    "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers
  } });
}

function encode(value) {
  return btoa(String.fromCharCode(...new TextEncoder().encode(value)))
    .replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function decode(value) {
  const padded = value.replaceAll("-", "+").replaceAll("_", "/");
  return new TextDecoder().decode(Uint8Array.from(atob(padded + "=".repeat((4 - padded.length % 4) % 4)), (char) => char.charCodeAt(0)));
}

async function signature(value, secret) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const bytes = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
  return btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

async function readSession(request, secret) {
  const cookie = request.headers.get("cookie") || "";
  const match = cookie.match(/(?:^|;\s*)armenian_session=([^;]+)/u);
  if (!match) return null;
  const [payload, supplied] = match[1].split(".");
  if (!payload || !supplied) return null;
  const expected = await signature(payload, secret);
  if (expected.length !== supplied.length) return null;
  let difference = 0;
  for (let index = 0; index < expected.length; index += 1) difference |= expected.charCodeAt(index) ^ supplied.charCodeAt(index);
  if (difference !== 0) return null;
  try {
    const session = JSON.parse(decode(payload));
    return session.exp > Date.now() ? session : null;
  } catch { return null; }
}

async function readUserData(env, googleSub) {
  if (env.USER_DATA_STORE) return env.USER_DATA_STORE.get(googleSub) || null;
  if (!env.SCAN_LIMITS_DB) throw new Error("USER_DATA_STORAGE_UNAVAILABLE");
  const row = await env.SCAN_LIMITS_DB.prepare(
    "SELECT data_json, updated_at FROM user_app_data WHERE google_sub = ?"
  ).bind(googleSub).first();
  return row ? { data: JSON.parse(row.data_json), updatedAt: row.updated_at } : null;
}

async function writeUserData(env, googleSub, data) {
  if (env.USER_DATA_STORE) {
    const row = { data, updatedAt: Date.now() };
    env.USER_DATA_STORE.set(googleSub, row);
    return row;
  }
  if (!env.SCAN_LIMITS_DB) throw new Error("USER_DATA_STORAGE_UNAVAILABLE");
  const row = { data, updatedAt: Date.now() };
  await env.SCAN_LIMITS_DB.prepare(`
    INSERT INTO user_app_data (google_sub, data_json, updated_at) VALUES (?, ?, ?)
    ON CONFLICT(google_sub) DO UPDATE SET data_json = excluded.data_json, updated_at = excluded.updated_at
  `).bind(googleSub, JSON.stringify(data), row.updatedAt).run();
  return row;
}

async function handleUserDataRequest(request, env) {
  if (!env.AUTH_SESSION_SECRET) return json({ error: "Нужен вход в аккаунт Google." }, 401);
  const session = await readSession(request, env.AUTH_SESSION_SECRET);
  if (!session?.sub) return json({ error: "Нужен вход в аккаунт Google." }, 401);
  try {
    if (request.method === "GET") {
      const saved = await readUserData(env, session.sub);
      return json(saved || { data: null, updatedAt: null });
    }
    if (request.method !== "PUT") return json({ error: "Метод не поддерживается." }, 405);
    let body;
    try { body = await request.json(); } catch { return json({ error: "Не удалось прочитать сохранённые данные." }, 400); }
    if (!body?.data || typeof body.data !== "object" || Array.isArray(body.data)) {
      return json({ error: "Некорректный формат данных аккаунта." }, 400);
    }
    for (const [key, value] of Object.entries(body.data)) {
      if (!USER_DATA_KEYS.has(key) || (value !== null && typeof value !== "string")) {
        return json({ error: "Некорректное поле данных аккаунта." }, 400);
      }
    }
    const bytes = new TextEncoder().encode(JSON.stringify(body.data)).byteLength;
    if (bytes > MAX_USER_DATA_BYTES) return json({ error: "Данные аккаунта превышают допустимый размер." }, 413);
    return json(await writeUserData(env, session.sub, body.data));
  } catch (error) {
    if (error instanceof Error && error.message === "USER_DATA_STORAGE_UNAVAILABLE") {
      return json({ error: "Хранилище прогресса не настроено." }, 503);
    }
    return json({ error: "Не удалось синхронизировать прогресс." }, 503);
  }
}

export async function handleAuthRequest(request, env = {}, fetchImpl = fetch) {
  const url = new URL(request.url);
  if (url.pathname === "/api/auth/data") return handleUserDataRequest(request, env);
  if (url.pathname === "/api/auth/config" && request.method === "GET") {
    const missing = ["GOOGLE_CLIENT_ID", "AUTH_SESSION_SECRET"].filter((name) => !env[name]);
    return missing.length === 0
      ? json({ clientId: env.GOOGLE_CLIENT_ID })
      : json({ error: "Google-вход пока не настроен.", missing }, 503);
  }
  if (url.pathname === "/api/auth/session" && request.method === "GET") {
    if (!env.AUTH_SESSION_SECRET) return json({ user: null });
    const session = await readSession(request, env.AUTH_SESSION_SECRET);
    return json({ user: session ? { sub: session.sub, name: session.name, email: session.email, picture: session.picture } : null });
  }
  if (url.pathname === "/api/auth/logout" && request.method === "POST") {
    const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
    return json({ user: null }, 200, { "set-cookie": `${SESSION_COOKIE}=; Path=/; HttpOnly${secure}; SameSite=Lax; Max-Age=0` });
  }
  if (url.pathname !== "/api/auth/google" || request.method !== "POST") return json({ error: "Метод не поддерживается." }, 405);
  if (!env.GOOGLE_CLIENT_ID || !env.AUTH_SESSION_SECRET) return json({ error: "Google-вход пока не настроен. Добавь GOOGLE_CLIENT_ID и AUTH_SESSION_SECRET." }, 503);

  let body;
  try { body = await request.json(); } catch { return json({ error: "Не удалось прочитать ответ Google." }, 400); }
  const credential = body?.credential;
  const accessToken = body?.accessToken;
  if (typeof credential !== "string" && typeof accessToken !== "string") return json({ error: "Google не вернул данные входа." }, 400);
  if ((credential && credential.length > 10000) || (accessToken && accessToken.length > 10000)) {
    return json({ error: "Google не вернул данные входа." }, 400);
  }
  try {
    let identity;
    if (accessToken) {
      const verifyResponse = await fetchImpl("https://oauth2.googleapis.com/tokeninfo", {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ access_token: accessToken })
      });
      const tokenInfo = await verifyResponse.json();
      const scopes = new Set(String(tokenInfo.scope || "").split(/\s+/u));
      const hasEmailScope = scopes.has("email") || scopes.has("https://www.googleapis.com/auth/userinfo.email");
      if (!verifyResponse.ok || tokenInfo.aud !== env.GOOGLE_CLIENT_ID || tokenInfo.azp !== env.GOOGLE_CLIENT_ID || !tokenInfo.sub || !hasEmailScope || !scopes.has("openid") || !["true", true].includes(tokenInfo.email_verified) || Number(tokenInfo.exp) * 1000 <= Date.now()) {
        return json({ error: "Не удалось подтвердить аккаунт Google." }, 401);
      }
      const profileResponse = await fetchImpl("https://openidconnect.googleapis.com/v1/userinfo", {
        headers: { authorization: `Bearer ${accessToken}` }
      });
      const profile = await profileResponse.json();
      if (!profileResponse.ok || profile.sub !== tokenInfo.sub || !profile.email || !["true", true].includes(profile.email_verified)) {
        return json({ error: "Не удалось подтвердить аккаунт Google." }, 401);
      }
      identity = profile;
    } else {
      const verifyResponse = await fetchImpl(`https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`);
      identity = await verifyResponse.json();
      if (!verifyResponse.ok || identity.aud !== env.GOOGLE_CLIENT_ID || !["https://accounts.google.com", "accounts.google.com"].includes(identity.iss) || !["true", true].includes(identity.email_verified) || !identity.sub || !identity.email || Number(identity.exp) * 1000 <= Date.now()) {
        return json({ error: "Не удалось подтвердить аккаунт Google." }, 401);
      }
    }
    const session = { sub: identity.sub, email: identity.email, name: identity.name || identity.email, picture: identity.picture || "", exp: Date.now() + SESSION_MAX_AGE * 1000 };
    const payload = encode(JSON.stringify(session));
    const token = `${payload}.${await signature(payload, env.AUTH_SESSION_SECRET)}`;
    const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
    return json({ user: { sub: session.sub, name: session.name, email: session.email, picture: session.picture } }, 200, {
      "set-cookie": `${SESSION_COOKIE}=${token}; Path=/; HttpOnly${secure}; SameSite=Lax; Max-Age=${SESSION_MAX_AGE}`
    });
  } catch {
    return json({ error: "Сервис Google временно недоступен. Попробуй ещё раз." }, 502);
  }
}
