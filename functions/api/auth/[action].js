import { handleAuthRequest } from "../../auth-handler.mjs";

export async function onRequest(context) {
  return handleAuthRequest(context.request, context.env);
}
