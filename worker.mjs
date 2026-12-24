import { handleScanRequest } from "./functions/scan-handler.mjs";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/scan") {
      return handleScanRequest(request, env);
    }

    return env.ASSETS.fetch(request);
  }
};
