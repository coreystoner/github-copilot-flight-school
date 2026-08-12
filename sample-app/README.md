# Flight School Task API

A small dependency-free Node.js application used throughout GitHub Copilot Flight School.

## Run it

```bash
npm test
npm start
```

The server listens on `http://localhost:3000`.

Demo account:

- Email: `demo@example.com`
- Password: `copilot123`

## API

| Method | Path | Authentication |
| --- | --- | --- |
| GET | `/health` | No |
| POST | `/api/login` | No |
| GET | `/api/profile` | Bearer token |
| GET | `/api/tasks` | Bearer token |
| POST | `/api/tasks` | Bearer token |

This application intentionally contains a stale task-list defect for the agent debugging lab. The normal test suite passes and marks the missing regression coverage as a TODO.
