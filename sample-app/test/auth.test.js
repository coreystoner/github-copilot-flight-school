const assert = require("node:assert/strict");
const { after, before, test } = require("node:test");
const { createApp } = require("../src/app");

let server;
let baseUrl;

before(async () => {
  server = createApp();
  await new Promise(resolve => server.listen(0, resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(() => new Promise(resolve => server.close(resolve)));

async function login(password = "copilot123") {
  return fetch(`${baseUrl}/api/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email: "demo@example.com", password })
  });
}

test("valid credentials return a token and public user", async () => {
  const response = await login();
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.ok(body.token);
  assert.deepEqual(body.user, {
    id: "user-1",
    email: "demo@example.com",
    name: "Demo Learner"
  });
});

test("invalid credentials are rejected", async () => {
  const response = await login("wrong-password");
  assert.equal(response.status, 401);
});

test("profile requires a valid bearer token", async () => {
  const loginBody = await (await login()).json();
  const response = await fetch(`${baseUrl}/api/profile`, {
    headers: { authorization: `Bearer ${loginBody.token}` }
  });

  assert.equal(response.status, 200);
  assert.equal((await response.json()).user.id, "user-1");
});
