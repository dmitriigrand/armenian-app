import { handleScanRequest } from "../scan-handler.mjs";

export async function onRequest(context) {
  return handleScanRequest(context.request, context.env);
}
