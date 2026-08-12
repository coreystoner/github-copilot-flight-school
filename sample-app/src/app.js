const http = require("node:http");
const { authenticateRequest, createToken, hashPassword, safeEqual } = require("./auth");
const store = require("./store");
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

function publicUser(user) {
  return { id: user.id, email: user.email, name: user.name };
}

function createApp() {
  return http.createServer(async (request, response) => {
    const url = new URL(request.url, "http://localhost");

    try {
      if (request.method === "GET" && url.pathname === "/health") {
        return sendJson(response, 200, { status: "ok" });
      }

      if (request.method === "POST" && url.pathname === "/api/login") {
        const body = await readJson(request);
        const email = String(body.email || "").trim().toLowerCase();
        const user = store.findUserByEmail(email);

        if (!user || !safeEqual(user.passwordHash, hashPassword(String(body.password || "")))) {
          return sendJson(response, 401, { error: "Invalid email or password" });
        }

        return sendJson(response, 200, {
          token: createToken(user),
          user: publicUser(user)
        });
      }

      const user = authenticateRequest(request, store.findUserById);
      if (!user) {
        return sendJson(response, 401, { error: "Authentication required" });
      }

      if (request.method === "GET" && url.pathname === "/api/profile") {
        return sendJson(response, 200, { user: publicUser(user) });
      }

      if (request.method === "GET" && url.pathname === "/api/tasks") {
        return sendJson(response, 200, { tasks: taskService.listTasks(user.id) });
      }

      if (request.method === "POST" && url.pathname === "/api/tasks") {
        const body = await readJson(request);
        const title = String(body.title || "").trim();
        if (!title) {
          return sendJson(response, 400, { error: "Title is required" });
        }
        return sendJson(response, 201, { task: taskService.createTask(user.id, title) });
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
