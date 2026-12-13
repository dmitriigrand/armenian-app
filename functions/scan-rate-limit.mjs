const MINUTE_LIMIT = 5;
const DAILY_IP_LIMIT = 30;
const GLOBAL_DAILY_LIMIT = 100;

async function hash(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function consume(database, key, limit, now, expiresAt) {
  const result = await database.prepare(`
    INSERT INTO scan_limits (key, count, expires_at) VALUES (?1, 1, ?3)
    ON CONFLICT(key) DO UPDATE SET
      count = CASE WHEN scan_limits.expires_at <= ?4 THEN 1 ELSE scan_limits.count + 1 END,
      expires_at = CASE WHEN scan_limits.expires_at <= ?4 THEN excluded.expires_at ELSE scan_limits.expires_at END
    WHERE scan_limits.expires_at <= ?4 OR scan_limits.count < ?2
    RETURNING count
  `).bind(key, limit, expiresAt, now).first();
  return result !== null;
}

export async function checkScanRateLimit(request, database, nowMs = Date.now()) {
  if (!database || typeof database.prepare !== "function") return { allowed: false, configured: false };

  const now = Math.floor(nowMs / 1000);
  const clientHash = await hash(request.headers.get("cf-connecting-ip") || "unknown");
  const minuteWindow = Math.floor(now / 60);
  const dayWindow = Math.floor(now / 86_400);
  const secondsToMinuteReset = 60 - (now % 60);
  const secondsToDayReset = 86_400 - (now % 86_400);
  const limits = [
    { key: `scan:minute:${clientHash}`, max: MINUTE_LIMIT, expiresAt: (minuteWindow + 1) * 60, retryAfter: secondsToMinuteReset },
    { key: `scan:day:${clientHash}`, max: DAILY_IP_LIMIT, expiresAt: (dayWindow + 1) * 86_400, retryAfter: secondsToDayReset },
    { key: "scan:global:day", max: GLOBAL_DAILY_LIMIT, expiresAt: (dayWindow + 1) * 86_400, retryAfter: secondsToDayReset }
  ];

  try {
    await database.prepare("DELETE FROM scan_limits WHERE expires_at <= ?1").bind(now).run();
    for (const limit of limits) {
      if (!await consume(database, limit.key, limit.max, now, limit.expiresAt)) {
        return { allowed: false, configured: true, retryAfter: limit.retryAfter };
      }
    }
  } catch {
    return { allowed: false, configured: false };
  }
  return { allowed: true, configured: true };
}
