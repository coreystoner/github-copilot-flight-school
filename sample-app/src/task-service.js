const crypto = require("node:crypto");
const store = require("./store");

let taskListCache;

function listTasks() {
  if (!taskListCache) {
    taskListCache = [...store.findTasks()];
  }
  return taskListCache;
}

function createTask(title) {
  return store.insertTask({
    id: crypto.randomUUID(),
    title,
    completed: false
  });
}

function resetTaskCache() {
  taskListCache = undefined;
}

module.exports = { createTask, listTasks, resetTaskCache };
