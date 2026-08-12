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

test("health endpoint confirms the server is running", async () => {
  const response = await fetch(`${baseUrl}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok" });
});

test("tasks can be listed", async () => {
  const response = await fetch(`${baseUrl}/api/tasks`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.tasks.length, 1);
});

test("a task can be created", async () => {
  const response = await fetch(`${baseUrl}/api/tasks`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: "Learn Copilot Chat" })
  });
  const body = await response.json();

  assert.equal(response.status, 201);
  assert.equal(body.task.title, "Learn Copilot Chat");
});
