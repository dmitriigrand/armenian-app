import test from "node:test";
import assert from "node:assert/strict";
import { handleAuthRequest } from "../functions/auth-handler.mjs";

const environment = { GOOGLE_CLIENT_ID: "client-id", AUTH_SESSION_SECRET: "a-test-secret-that-is-long-enough" };

test("auth config stays unavailable until credentials are configured", async () => {
  const response = await handleAuthRequest(new Request("https://example.test/api/auth/config"));
  assert.equal(response.status, 503);
});

test("Google sign-in rejects an ID token for a different client", async () => {
  const request = new Request("https://example.test/api/auth/google", {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ credential: "token" })
  });
  const response = await handleAuthRequest(request, environment, async () => new Response(JSON.stringify({
    aud: "other-client", iss: "https://accounts.google.com", email_verified: "true", exp: String(Date.now() / 1000 + 60)
  })));
  assert.equal(response.status, 401);
});

test("Google access token from another OAuth client is rejected", async () => {
  let userInfoRequested = false;
  const request = new Request("https://example.test/api/auth/google", {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ accessToken: "token" })
  });
  const response = await handleAuthRequest(request, environment, async (url) => {
    if (String(url).includes("tokeninfo")) return new Response(JSON.stringify({
      aud: "other-client", azp: "other-client", sub: "user-1", email_verified: "true",
      exp: String(Date.now() / 1000 + 60), scope: "openid https://www.googleapis.com/auth/userinfo.email"
    }));
    userInfoRequested = true;
    return new Response(JSON.stringify({ sub: "user-1", email: "learner@example.com", email_verified: true }));
  });
  assert.equal(response.status, 401);
  assert.equal(userInfoRequested, false);
});

test("Google access token opens a session after audience and user profile verification", async () => {
  const request = new Request("https://example.test/api/auth/google", {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ accessToken: "token" })
  });
  const response = await handleAuthRequest(request, environment, async (url) => {
    if (String(url).includes("tokeninfo")) return new Response(JSON.stringify({
      aud: environment.GOOGLE_CLIENT_ID, azp: environment.GOOGLE_CLIENT_ID, sub: "user-2",
      email_verified: "true", exp: String(Date.now() / 1000 + 60),
      scope: "openid https://www.googleapis.com/auth/userinfo.email https://www.googleapis.com/auth/userinfo.profile"
    }));
    return new Response(JSON.stringify({
      sub: "user-2", email: "learner@example.com", email_verified: true, name: "Learner", picture: "https://example.test/avatar.png"
    }));
  });
  assert.equal(response.status, 200);
  assert.match(response.headers.get("set-cookie"), /HttpOnly/u);
  assert.deepEqual((await response.json()).user, {
    sub: "user-2", name: "Learner", email: "learner@example.com", picture: "https://example.test/avatar.png"
  });
});

test("verified Google identity receives an HttpOnly session and can log out", async () => {
  const userDataStore = new Map();
  const authEnvironment = { ...environment, USER_DATA_STORE: userDataStore };
  const request = new Request("https://example.test/api/auth/google", {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ credential: "token" })
  });
  const response = await handleAuthRequest(request, authEnvironment, async () => new Response(JSON.stringify({
    aud: environment.GOOGLE_CLIENT_ID, iss: "https://accounts.google.com", email_verified: "true",
    exp: String(Date.now() / 1000 + 60), sub: "user-1", email: "learner@example.com", name: "Learner"
  })));
  assert.equal(response.status, 200);
  assert.match(response.headers.get("set-cookie"), /HttpOnly/u);
  const sessionResponse = await handleAuthRequest(new Request("https://example.test/api/auth/session", {
    headers: { cookie: response.headers.get("set-cookie").split(";")[0] }
  }), authEnvironment);
  assert.deepEqual((await sessionResponse.json()).user, { sub: "user-1", name: "Learner", email: "learner@example.com", picture: "" });
  const cookie = response.headers.get("set-cookie").split(";")[0];
  const savedData = { "ayb-course-v4": JSON.stringify({ current: 5, mastered: [0, 1] }), "ayb-custom-phrasebook-v1": null };
  const putResponse = await handleAuthRequest(new Request("https://example.test/api/auth/data", {
    method: "PUT", headers: { cookie, "content-type": "application/json" }, body: JSON.stringify({ data: savedData })
  }), authEnvironment);
  assert.equal(putResponse.status, 200);
  const getResponse = await handleAuthRequest(new Request("https://example.test/api/auth/data", { headers: { cookie } }), authEnvironment);
  assert.deepEqual((await getResponse.json()).data, savedData);
  const logout = await handleAuthRequest(new Request("https://example.test/api/auth/logout", { method: "POST" }), environment);
  assert.match(logout.headers.get("set-cookie"), /Max-Age=0/u);
});

test("account data endpoint requires a signed-in Google session", async () => {
  const response = await handleAuthRequest(new Request("https://example.test/api/auth/data"), environment);
  assert.equal(response.status, 401);
});
