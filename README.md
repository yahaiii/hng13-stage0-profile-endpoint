## Stage 0 — Dynamic Profile Endpoint

A small Express API that exposes a single endpoint `GET /me` returning a profile object and a fresh cat fact from https://catfact.ninja/fact on every request.

This README covers setup, local run steps, tests, environment variables, and quick verification steps so you can validate the endpoint before submission.

## Requirements
- Node.js 18+ (Node 20 recommended)
- npm (or pnpm/yarn) available on your PATH

## What this project provides
- `GET /me` - returns JSON with the exact schema required for Stage 0:

  ```json
  {
    "status": "success",
    "user": {
      "email": "you@example.com",
      "name": "Your Full Name",
      "stack": "Node.js/Express"
    },
    "timestamp": "2025-10-24T12:34:56.789Z",
    "fact": "A random cat fact string"
  }
  ```

- Exports the Express `app` (in `index.js`) so tests can import it without starting the server.
- `server.js` is a tiny launcher that reads `process.env.PORT` and starts the server for production/local runs.

## Dependencies
This project uses the following key packages (listed in `package.json`):

- express — web framework
- axios — HTTP client used to fetch cat facts
- cors — cross-origin support
- morgan — request logging
- express-rate-limit — simple rate limiting
- dotenv — load `.env` in development

Dev dependencies:

- jest — test runner
- supertest — HTTP assertions for Express apps
- nodemon — optional dev reloader

Install them with:

```powershell
# from project root
npm install
# (devDependencies will be installed too)
```

## Environment variables
Create a `.env` file in the project root or set these in your host platform.

- PORT (optional) — port to run server on (default: 3000)
- EMAIL — email to return in the `/me` response (required)
- FULL_NAME — full name to return in the `/me` response (required)
- STACK — stack/role string returned in the `/me` response (defaults to `Node.js/Express`)

You can copy the included `.env.example` to `.env` and edit the values:

```powershell
cp .env.example .env
# then open .env in your editor and set values
```

Important: Do NOT commit any real secrets into the repository. When deploying, set these values using your host's environment variable settings (Render / Fly / Railway / Heroku, etc.).

## Run locally
There are two ways to run locally:

1) Start the server directly (recommended for testing):

```powershell
# development or production run
npm start
# the app uses server.js which reads process.env.PORT or defaults to 3000
```

2) Run in development with auto-reload (if you want live reload):

```powershell
npm run dev
```

After the server starts, open: http://127.0.0.1:3000/me (or where your PORT points).

## Verify the endpoint locally (quick checks)

PowerShell curl-style check:

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:3000/me -Method GET | ConvertTo-Json -Depth 5
```

Or with curl (WSL / Git Bash / macOS):

```bash
curl -sS http://127.0.0.1:3000/me | jq
```

Expect `Content-Type: application/json`, HTTP 200 and the JSON object shape above. The `timestamp` should be an ISO 8601 string and should change between requests.

Programmatic verification (Node one-liner):

```powershell
node -e "const axios=require('axios');(async()=>{const r=await axios.get('http://127.0.0.1:3000/me');console.log(JSON.stringify(r.data,null,2));})();"
```

## Tests
This project includes tests using Jest + Supertest. Current tests live in the `tests/` directory.

Run tests locally with:

```powershell
npm test
```

What tests check:
- `/me` responds with HTTP 200
- Content-Type is JSON
- Response contains `status`, `user.email`, `user.name`, `user.stack`, `timestamp`, and `fact` fields

Note: The integration test currently calls the real Cat Facts API. For CI stability, consider mocking `axios.get` (I can add deterministic mocks on request). If you run tests on CI without mocks, network flakiness may cause intermittent failures.

## API documentation (concise)

GET /me
- Returns 200 with JSON described above.
- Response headers include `Content-Type: application/json`.
- Behavior on external API failure: The server will still return HTTP 200 with a fallback `fact` string so the schema remains stable.

Optional health check (for hosts/load balancers)
- GET /health — returns 200 OK with a small JSON `{ "status": "ok", "uptime": <seconds>, "timestamp": "<ISO>" }` (recommended to add). If you'd like, I can add `/health` to `index.js`.

## Deployment notes
- Use your host's environment variable configuration to set `EMAIL`, `FULL_NAME`, and `STACK`.
- Use `node server.js` as the start command for most hosts.
- Consider adding a small container (Dockerfile) if your host prefers images.

## Troubleshooting

- If you see test failures due to network calls, either add a local `.env` to control behavior or mock `axios` in tests.
- If the UI/host provides a different port (like `PORT` via env), the server reads `process.env.PORT` automatically.

## Next steps (recommended before public submission)

1. Add deterministic tests (mock `axios`) so CI doesn't call external API.
2. Add a small `/health` endpoint for platform readiness probes.
3. Add a GitHub Actions workflow to run tests on pushes/PRs (I can add these files if you want).

---

If you'd like, I can now:
- add `/health` to `index.js`,
- add a Dockerfile,
- add GitHub Actions CI file `.github/workflows/ci.yml`, or
- make tests deterministic by mocking `axios`.

Tell me which one(s) you want and I will implement them next.

MIT
# Stage 0 — Dynamic Profile Endpoint

This small project implements a GET /me endpoint that returns your profile information and a dynamic cat fact fetched from https://catfact.ninja/fact.

## Features
- GET /me returns JSON with the exact required schema
- Fetches a fresh cat fact for every request
- Handles timeouts and external API errors gracefully (returns fallback fact)
- Uses environment variables for configurable fields (email, name, stack)

## Quick start
1. Clone the repo
2. Install dependencies

PowerShell (Windows):
```powershell
cd path\to\project
npm install
cp .env.example .env   # or copy and update manually
# edit .env to set EMAIL and FULL_NAME
npm start
```

The server will start on the port set in `.env` or 3000 by default.

## API
GET /me
- Response: 200 OK
- Content-Type: application/json
- Body shape:
```
{
  "status": "success",
  "user": {
    "email": "you@example.com",
    "name": "Your Full Name",
    "stack": "Node.js/Express"
  },
  "timestamp": "<ISO 8601 UTC>",
  "fact": "<random cat fact>"
}
```

## Tests
This project includes a basic Jest + Supertest test that checks /me returns 200 and the expected keys.

Run:
```powershell
npm test
```

## Environment variables
- PORT — port to run server on (default 3000)
- EMAIL — your email address (will be returned in the response)
- FULL_NAME — your full name
- STACK — your backend stack (default: Node.js/Express)

## Notes and best practices
- Timeout for external API is set to 2000ms. If the Cat Facts API is unavailable, the endpoint still returns 200 with a fallback fact.
- Add logging, rate-limiting and better error metrics when deploying publicly.

## License
MIT
