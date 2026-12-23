# Bug Tracker API

Base URL: `http://localhost:3000/api`. On Windows, run these commands in Git Bash.

| Method | URL | Purpose | Status codes |
|---|---|---|---|
| GET | /health | Health check | 200 |
| GET | /bugs?status=&severity=&q= | List and filter bugs | 200 |
| GET | /bugs/:id | Read one bug | 200, 404 |
| POST | /bugs | Create a bug | 201, 400 |
| PUT | /bugs/:id | Replace a bug (title, severity, status, sprint required) | 200, 400, 404 |
| PATCH | /bugs/:id | Change some fields | 200, 400, 404 |
| DELETE | /bugs/:id | Delete a bug | 204, 404 |

PUT resets an omitted `description` or `assignee` to empty.

## Fields
| Field | Rule |
|---|---|
| title | 5-100 characters, required |
| description | up to 500 characters |
| severity | low, medium, high, critical |
| status | open, in-progress, resolved |
| assignee | up to 50 characters |
| sprint | whole number 1-52 |

Errors look like `{ "message": "Validation failed", "errors": { "title": "..." } }`.

## Examples

```bash
# GET
curl "http://localhost:3000/api/bugs?status=open&severity=high&q=login"

# POST
curl -X POST http://localhost:3000/api/bugs -H "Content-Type: application/json" \
  -d '{"title":"Logout link is broken","severity":"high"}'

# PUT
curl -X PUT http://localhost:3000/api/bugs/1 -H "Content-Type: application/json" \
  -d '{"title":"Login button broken","severity":"high","status":"open","sprint":1}'

# PATCH
curl -X PATCH http://localhost:3000/api/bugs/1 -H "Content-Type: application/json" \
  -d '{"status":"resolved"}'

# DELETE
curl -i -X DELETE http://localhost:3000/api/bugs/1
```
