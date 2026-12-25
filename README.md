# Northstar Studio

A responsive creative-studio website built with React, Vite, Express, and PostgreSQL. It includes marketing pages, account authentication, saved palettes, PWA support, dark mode, animations, and in-app alerts.

## Local setup

```powershell
cd backend
npm.cmd install
npm.cmd run dev
```

In a second terminal:

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:5173`.

`backend/.env` must contain:

```dotenv
PORT=5000
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@127.0.0.1:5432/northstar_db
DATABASE_SSL=false
PGSSL=false
JWT_SECRET=replace-with-a-random-secret-at-least-32-characters
CLIENT_ORIGIN=http://localhost:5173
```

The API automatically creates the required PostgreSQL tables from `backend/migrations/schema.sql` on startup. No manual SQL import is required for a fresh database.

## Render deployment (single Web Service)

The repository includes `render.yaml` for one combined deployment. One Render Web Service hosts both the Express API and the built React frontend.

### Deployment settings

| Setting | Value |
| --- | --- |
| Service type | Web Service |
| Runtime | Node |
| Root Directory | Leave empty (repository root) |
| Build Command | `npm ci && npm run build` |
| Start Command | `npm start` |
| Health Check Path | `/api/health` |
| Plan | Free |

### Environment variables

| Variable | Required value |
| --- | --- |
| `NODE_ENV` | `production` |
| `DATABASE_URL` | External Neon or Render PostgreSQL connection URL |
| `DATABASE_SSL` | `true` |
| `PGSSL` | `true` |
| `JWT_SECRET` | Generated automatically by `render.yaml`, or set a private random secret |
| `CLIENT_ORIGIN` | The final Render URL, for example `https://northstar.onrender.com` |

Render supplies `PORT`; do not set a fixed port.

The frontend is built to `frontend/dist`. Express serves that build and `/api/*` routes from the same service. The API reads `backend/migrations/schema.sql` at startup and creates or updates the required tables.

## API

| Method | Route | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/themes` | List saved palettes |
| POST | `/api/themes` | Create a palette |
| PUT | `/api/themes/:id` | Update a palette |
| PATCH | `/api/themes/:id/activate` | Activate a palette |
| DELETE | `/api/themes/:id` | Delete a palette |
| GET | `/api/health` | Health check |
