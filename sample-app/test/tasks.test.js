const assert = require("node:assert/strict");
const { beforeEach, test } = require("node:test");
const store = require("../src/store");
const taskService = require("../src/task-service");

beforeEach(() => {
  store.resetTasks();
  taskService.resetTaskCache();
});

test("users only receive their own tasks", () => {
  const tasks = taskService.listTasks("user-1");
  assert.equal(tasks.length, 1);
  assert.ok(tasks.every(task => task.userId === "user-1"));
});

test("a task can be created for a user", () => {
  const task = taskService.createTask("user-1", "Practice agent mode");
  assert.equal(task.userId, "user-1");
  assert.equal(task.title, "Practice agent mode");
  assert.equal(task.completed, false);
});

test.todo("a newly created task appears after the task list was previously read");
