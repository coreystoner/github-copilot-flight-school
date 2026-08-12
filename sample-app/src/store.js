const { hashPassword } = require("./auth");

const users = [
  {
    id: "user-1",
    email: "demo@example.com",
    name: "Demo Learner",
    passwordHash: hashPassword("copilot123")
  }
];

const tasks = [
  {
    id: "task-1",
    userId: "user-1",
    title: "Complete GitHub Copilot Flight School",
    completed: false
  }
];

function findUserByEmail(email) {
  return users.find(user => user.email === email);
}

function findUserById(id) {
  return users.find(user => user.id === id);
}

function findTasksByUserId(userId) {
  return tasks.filter(task => task.userId === userId);
}

function insertTask(task) {
  tasks.push(task);
  return task;
}

function resetTasks() {
  tasks.splice(0, tasks.length, {
    id: "task-1",
    userId: "user-1",
    title: "Complete GitHub Copilot Flight School",
    completed: false
  });
}

module.exports = {
  findUserByEmail,
  findUserById,
  findTasksByUserId,
  insertTask,
  resetTasks
};
