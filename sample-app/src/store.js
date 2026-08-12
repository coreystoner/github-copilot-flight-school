const tasks = [
  {
    id: "task-1",
    title: "Complete GitHub Copilot Flight School",
    completed: false
  }
];

function findTasks() {
  return tasks;
}

function insertTask(task) {
  tasks.push(task);
  return task;
}

function resetTasks() {
  tasks.splice(0, tasks.length, {
    id: "task-1",
    title: "Complete GitHub Copilot Flight School",
    completed: false
  });
}

module.exports = {
  findTasks,
  insertTask,
  resetTasks
};
