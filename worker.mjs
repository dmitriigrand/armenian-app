import { handleScanRequest } from "./functions/scan-handler.mjs";
import { handleAuthRequest } from "./functions/auth-handler.mjs";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/scan") {
      return handleScanRequest(request, env);
    }
    if (url.pathname.startsWith("/api/auth/")) return handleAuthRequest(request, env);

    return env.ASSETS.fetch(request);
  }
};
