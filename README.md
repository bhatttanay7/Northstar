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

## Render deployment

The repository includes `render.yaml` for one Express API and one Vite static site.

### 1. Create the PostgreSQL database

Create a Neon PostgreSQL database or a Render PostgreSQL database. Copy its external PostgreSQL connection URL into `DATABASE_URL`.

Neon example:

```text
postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require
```

### 2. Create the API service

Use these exact settings:

| Setting | Value |
| --- | --- |
| Service type | Web Service |
| Runtime | Node |
| Root Directory | `backend` |
| Build Command | `npm ci` |
| Start Command | `node server.js` |
| Health Check Path | `/api/health` |

Environment variables:

| Variable | Required value |
| --- | --- |
| `NODE_ENV` | `production` |
| `DATABASE_URL` | External PostgreSQL URL from Neon or Render |
| `DATABASE_SSL` | `true` |
| `PGSSL` | `true` |
| `JWT_SECRET` | A private random secret of at least 32 characters |
| `CLIENT_ORIGIN` | Your deployed frontend URL |

Render may provide `PORT` automatically. Do not set a fixed port. The API reads `backend/migrations/schema.sql` at startup and creates or updates the required tables.

### 3. Create the static frontend service

Use these exact settings:

| Setting | Value |
| --- | --- |
| Service type | Static Site |
| Root Directory | `frontend` |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |

Environment variable:

| Variable | Required value |
| --- | --- |
| `VITE_API_URL` | `https://YOUR-API-SERVICE.onrender.com/api` |

Set `CLIENT_ORIGIN` on the API to the exact frontend URL, for example `https://northstar-web.onrender.com`. Separate multiple allowed origins with commas.

The included SPA rewrite sends unmatched routes such as `/studio`, `/services`, `/work`, `/contact`, and `/login` to `/index.html`.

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
