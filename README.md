# Bug Tracker (CS-301L Lab 15)

![CI](https://github.com/YOUR_USERNAME/lab15-bugtracker/actions/workflows/ci.yml/badge.svg)

A team bug tracker: Express REST API plus a React (Vite) frontend.

## Run
Needs Node 22.12 or newer. Use two terminals.

```bash
cd server
npm install
npm run dev      # http://localhost:3000
```

```bash
cd client
npm install
npm run dev      # http://localhost:5173
```

Tests: `npm test` in `server/`. Lint and build: `npm run lint` and `npm run build` in `client/`.
Data is kept in memory, so it resets when the server restarts.

## Routes
| Path | Page |
|---|---|
| / | Dashboard |
| /bugs | Bug list with filters |
| /bugs/new | Report a bug |
| /bugs/:id | Bug details |
| /bugs/:id/edit | Edit a bug |
| /board | Sprint board |
| * | 404 page |

## Endpoints
| Method | URL | Purpose |
|---|---|---|
| GET | /api/health | Health check |
| GET | /api/bugs | List (status, severity, q) |
| GET | /api/bugs/:id | Read one |
| POST | /api/bugs | Create |
| PUT | /api/bugs/:id | Replace |
| PATCH | /api/bugs/:id | Partial update |
| DELETE | /api/bugs/:id | Delete |

More detail: [docs/api.md](docs/api.md).

## Reflection questions

**1. Why does fetch not reject for a 404, and how is it handled?**
A 404 is still a completed HTTP response; fetch rejects only when no usable response arrives, such as a network failure or an abort. `api.js` checks `response.ok` and throws an `ApiError` with the status, message and field errors.

**2. URL params, search params and location state?**
URL params identify a resource (`/bugs/3`). Search params describe a view (`/bugs?status=open`, `/board?sprint=2`). Location state is hidden data passed with a navigation; this app does not use it, but an example would be remembering which page a "Back" link should return to.

**3. What is CORS, and why does the Vite proxy remove the need for it?**
CORS is how a server tells the browser which other origins may read its responses. With the proxy, the browser only talks to `localhost:5173` and Vite forwards `/api` to port 3000, so the request is same-origin.

**4. What is a race condition, and how does AbortController help?**
An older, slower request can finish after a newer one and overwrite it with stale data. `useFetch` aborts the old request in the effect cleanup and ignores its result.

**5. PUT vs PATCH?**
PUT replaces the whole resource; PATCH changes only the fields sent. The board uses PATCH because moving a card changes only `status`.

**6. Scrum roles, sprint goal and Sprint 1 scope?**
The Product Owner orders the backlog, the Scrum Master removes blockers and Developers build the increment. The sprint goal is the single outcome the sprint should deliver. Sprint 1 holds the stories needed for a complete report-to-resolve flow plus CI and docs (32 points).

**7. CI vs Continuous Delivery vs Continuous Deployment?**
CI builds and tests every change. Delivery keeps each passing build ready for a manual release; Deployment releases it automatically. This pipeline does CI and produces a build artifact; its deploy job is only a demonstration.

**8. Why npm ci in a pipeline?**
It installs exactly what `package-lock.json` lists, fails if it disagrees with `package.json`, and never rewrites it, so builds are repeatable.
