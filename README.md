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
