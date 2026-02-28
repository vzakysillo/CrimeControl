# Demo: Roles and moderation (submissions)

A separate demo project for:
- **React (Vite)**: lists, pages, routing, auth
- **Backend (Koa + Mongoose)**: REST API, JWT, roles (user / moderator)
- Content moderation: statuses `pending` → `approved` / `rejected`

The domain is intentionally different from the course assignment (submissions instead of violations) so this remains a demo, not a ready-made solution.

## Run

1. **MongoDB** must be running locally (e.g. `mongodb://localhost:27017`).

2. **Backend:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   Server: http://localhost:3001

3. **Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   App: http://localhost:5174 (proxy to API on 3001)

## Demo users

After first run you can register two users (choose role on registration):
- **User** — creates submissions, sees only approved ones
- **Moderator** — sees pending submissions list, approves or rejects

## API (overview)

- `POST /auth/register` — register (body: name, email, password, role?)
- `POST /auth/login` — login (body: email, password)
- `GET /submissions` — public, approved only
- `POST /submissions` — create submission (Authorization: Bearer …)
- `GET /submissions/:id` — details (approved only)
- Moderator (header `Authorization` with JWT):
  - `GET /submissions/moderator/pending`
  - `GET /submissions/moderator/:id`
  - `PATCH /submissions/moderator/:id/approve`
  - `PATCH /submissions/moderator/:id/reject`
