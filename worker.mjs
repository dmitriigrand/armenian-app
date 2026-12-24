import { handleScanRequest } from "./functions/scan-handler.mjs";
import { handleAuthRequest } from "./functions/auth-handler.mjs";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/scan") {
      return handleScanRequest(request, env);
    }
    if (url.pathname.startsWith("/api/auth/")) return handleAuthRequest(request, env);

    const response = await env.ASSETS.fetch(request);
    if (!response.headers.get("content-type")?.includes("text/html")) return response;
    const headers = new Headers(response.headers);
    headers.set("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  }
};
