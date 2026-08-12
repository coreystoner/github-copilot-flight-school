const assert = require("node:assert/strict");
const { beforeEach, test } = require("node:test");
const store = require("../src/store");
const taskService = require("../src/task-service");

beforeEach(() => {
  store.resetTasks();
  taskService.resetTaskCache();
});

test("the task list contains the starter task", () => {
  const tasks = taskService.listTasks();
  assert.equal(tasks.length, 1);
  assert.equal(tasks[0].title, "Complete GitHub Copilot Flight School");
});

test("a task can be created", () => {
  const task = taskService.createTask("Practice agent mode");
  assert.equal(task.title, "Practice agent mode");
  assert.equal(task.completed, false);
});

test.todo("a newly created task appears after the task list was previously read");
