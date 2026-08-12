const http = require("node:http");
const taskService = require("./task-service");

function sendJson(response, status, body) {
  response.writeHead(status, { "content-type": "application/json" });
  response.end(JSON.stringify(body));
}

async function readJson(request) {
  const chunks = [];
  for await (const chunk of request) {
    chunks.push(chunk);
  }

  if (chunks.length === 0) {
    return {};
  }

  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

function createApp() {
  return http.createServer(async (request, response) => {
    const url = new URL(request.url, "http://localhost");

    try {
      if (request.method === "GET" && url.pathname === "/health") {
        return sendJson(response, 200, { status: "ok" });
      }

      if (request.method === "GET" && url.pathname === "/api/tasks") {
        return sendJson(response, 200, { tasks: taskService.listTasks() });
      }

      if (request.method === "POST" && url.pathname === "/api/tasks") {
        const body = await readJson(request);
        const title = String(body.title || "").trim();
        if (!title) {
          return sendJson(response, 400, { error: "Title is required" });
        }
        return sendJson(response, 201, { task: taskService.createTask(title) });
      }

      return sendJson(response, 404, { error: "Not found" });
    } catch (error) {
      if (error instanceof SyntaxError) {
        return sendJson(response, 400, { error: "Invalid JSON" });
      }
      return sendJson(response, 500, { error: "Internal server error" });
    }
  });
}

module.exports = { createApp };
