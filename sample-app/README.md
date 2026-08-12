# Flight School Task API

A small dependency-free Node.js application used throughout GitHub Copilot Flight School. It intentionally uses an in-memory store and a single task resource so beginners can follow the entire request flow.

## Run it

```bash
npm test
npm start
```

The server listens on `http://localhost:3000`.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/health` | Confirm the server is running |
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Create a task |

This application intentionally contains a stale task-list defect for the agent debugging lab. The normal test suite passes and marks the missing regression coverage as a TODO.
