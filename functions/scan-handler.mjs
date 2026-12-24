import { checkScanRateLimit } from "./scan-rate-limit.mjs";

const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const MAX_TEXT_LENGTH = 5500;
const MAX_WORDS = 60;
const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
}

async function readGoogleResponse(response, serviceName) {
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload.error) {
    const message = payload.error?.message || `${serviceName} не смог обработать запрос.`;
    throw new Error(message);
  }
  return payload;
}

export async function handleScanRequest(request, env = {}, fetchImpl = fetch) {
  if (request.method !== "POST") return jsonResponse({ error: "Используй POST-запрос." }, 405);
  if (!env.GOOGLE_CLOUD_API_KEY) return jsonResponse({ error: "Не задан GOOGLE_CLOUD_API_KEY." }, 503);

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Не удалось прочитать изображение." }, 400);
  }

  const { imageBase64, mimeType } = body || {};
  if (typeof imageBase64 !== "string" || !imageBase64 || !ALLOWED_IMAGE_TYPES.has(mimeType)) {
    return jsonResponse({ error: "Нужен снимок в формате JPEG, PNG или WebP." }, 400);
  }
  const imageBytes = Math.floor(imageBase64.length * 3 / 4);
  if (imageBytes > MAX_IMAGE_BYTES) return jsonResponse({ error: "Снимок слишком большой. Выбери фото до 4 МБ." }, 413);

  const rateLimit = await checkScanRateLimit(request, env.SCAN_LIMITS_DB);
  if (!rateLimit.configured) return jsonResponse({ error: "Лимитер фото-перевода не настроен." }, 503);
  if (!rateLimit.allowed) {
    return new Response(JSON.stringify({ error: "Лимит сканирований исчерпан. Попробуй позже." }), {
      status: 429,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "no-store",
        "retry-after": String(rateLimit.retryAfter)
      }
    });
  }

  try {
    const googleHeaders = { "content-type": "application/json", "x-goog-api-key": env.GOOGLE_CLOUD_API_KEY };
    const visionResponse = await fetchImpl("https://vision.googleapis.com/v1/images:annotate", {
      method: "POST",
      headers: googleHeaders,
      body: JSON.stringify({ requests: [{
        image: { content: imageBase64 },
        features: [{ type: "DOCUMENT_TEXT_DETECTION" }],
        imageContext: { languageHints: ["hy"] }
      }] })
    });
    const visionPayload = await readGoogleResponse(visionResponse, "Google Vision");
    const recognizedText = visionPayload.responses?.[0]?.fullTextAnnotation?.text?.trim() || "";
    if (!recognizedText) return jsonResponse({ error: "На снимке не найден армянский текст. Попробуй сделать фото ближе и при хорошем освещении." }, 422);
    if (recognizedText.length > MAX_TEXT_LENGTH) {
      return jsonResponse({ error: "На снимке слишком много текста. Выбери фрагмент покороче." }, 413);
    }

    const armenianLetter = "\\u0531-\\u0556\\u0561-\\u0587\\uFB13-\\uFB17";
    const words = [...new Set(recognizedText.match(new RegExp(`[${armenianLetter}]+(?:[-’'][${armenianLetter}]+)*`, "gu")) || [])]
      .slice(0, MAX_WORDS);
    if (!words.length) return jsonResponse({ error: "Не удалось выделить армянские слова из распознанного текста." }, 422);

    const translationResponse = await fetchImpl("https://translation.googleapis.com/language/translate/v2", {
      method: "POST",
      headers: googleHeaders,
      body: JSON.stringify({ q: [recognizedText, ...words], source: "hy", target: "ru", format: "text" })
    });
    const translationPayload = await readGoogleResponse(translationResponse, "Google Translate");
    const translations = translationPayload.data?.translations;
    if (!Array.isArray(translations) || translations.length !== words.length + 1) {
      throw new Error("Google Translate вернул неполный результат.");
    }

    return jsonResponse({
      recognizedText,
      textTranslation: translations[0].translatedText,
      words: words.map((word, index) => ({ word, translation: translations[index + 1].translatedText }))
    });
  } catch (error) {
    return jsonResponse({ error: error instanceof Error ? error.message : "Не удалось распознать и перевести снимок." }, 502);
  }
}
