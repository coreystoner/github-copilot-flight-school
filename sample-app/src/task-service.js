const crypto = require("node:crypto");
const store = require("./store");

const taskListCache = new Map();

function listTasks(userId) {
  if (!taskListCache.has(userId)) {
    taskListCache.set(userId, store.findTasksByUserId(userId));
  }
  return taskListCache.get(userId);
}

function createTask(userId, title) {
  return store.insertTask({
    id: crypto.randomUUID(),
    userId,
    title,
    completed: false
  });
}

function resetTaskCache() {
  taskListCache.clear();
}

module.exports = { createTask, listTasks, resetTaskCache };
