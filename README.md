# GitHub Copilot Flight School

An interactive, progressive GitHub Copilot tutorial for a mixed technical audience. It starts with setup and inline suggestions, then builds through prompting, codebase exploration, multi-file editing, agent mode, GitHub workflows, customization, responsible use, and an end-to-end capstone.

## Start the tutorial

Open `index.html` in a modern browser, or use the repository's GitHub Pages site when enabled. Progress is stored locally in the browser.

## Real sample application

The `sample-app` folder contains a dependency-free Node.js Task API used throughout the technical labs. It includes authentication, protected task routes, tests, and an intentional stale-data defect for the agent debugging exercise.

```bash
cd sample-app
npm test
npm start
```

Requires Node.js 20 or newer. Demo credentials are documented in `sample-app/README.md`.

## Curriculum

1. Install GitHub Copilot and open the sample application
2. Inline suggestions
3. Chat and prompt engineering
4. Trace the application's authentication flow
5. Implement task validation across code and tests
6. Use an agent to reproduce and fix stale task data
7. Put real changes through a GitHub pull-request workflow
8. Add custom instructions, agents, MCP, and skills
9. Practice responsible use and governance
10. Extend the Task API with saved searches in the capstone