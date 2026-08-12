# GitHub Copilot Flight School

An interactive, progressive GitHub Copilot tutorial for a mixed technical audience. It starts with setup and inline suggestions, then builds through prompting, code exploration, multi-file editing, agent mode, GitHub workflows, customization, responsible use, and an end-to-end capstone.

## Start the tutorial

Open `index.html` in a modern browser. Progress is stored locally in the browser.

## Beginner-friendly sample application

The `sample-app` folder contains a dependency-free Node.js Task API used throughout the technical labs. It deliberately has one resource, three endpoints, an in-memory array, and a short request path:

`src/app.js` → `src/task-service.js` → `src/store.js`

It also contains an intentional stale-list defect for the agent debugging lab.

```bash
cd sample-app
npm test
npm start
```

Requires Node.js 20 or newer.

## Curriculum

1. Install GitHub Copilot and open the sample application
2. Generate a tiny task helper with inline suggestions
3. Improve and run a prompt in Copilot Chat
4. Trace `GET /api/tasks` through three files
5. Add task-title validation and tests
6. Use an agent to reproduce and fix stale task data
7. Put real changes through a pull-request workflow
8. Add custom instructions and explore advanced extensibility
9. Practice responsible use and review
10. Add a complete-task endpoint in the capstone