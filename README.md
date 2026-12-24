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
JWT_SECRET=87f3ac7a72ed69ab9190f5a9cd877f430c020f0782689d41ae993671c9309976be62494d2077127ac46bd8514df68582
CLIENT_ORIGIN=http://localhost:5173
```

The API automatically creates the required PostgreSQL tables from `backend/migrations/schema.sql` on startup. No manual SQL import is required for a fresh database.

## Render deployment

The repository includes `render.yaml` with separate API and static-site services.

### API service

- Root Directory: `backend`
- Build Command: `npm ci`
- Start Command: `node server.js`
- Health Check Path: `/api/health`

Required API environment variables:

| Variable | Example |
| --- | --- |
| `DATABASE_URL` | `postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require` |
| `DATABASE_SSL` | `true` |
| `JWT_SECRET` | Generate a private random secret of at least 32 characters |
| `CLIENT_ORIGIN` | `https://your-northstar-site.onrender.com` |
| `NODE_ENV` | `production` |

The API imports `backend/migrations/schema.sql` automatically during startup, so replacing `DATABASE_URL` with Neon or another PostgreSQL database initializes the required tables.

### Static website service

- Root Directory: `frontend`
- Build Command: `npm ci && npm run build`
- Publish Directory: `dist`

Required frontend environment variable:

| Variable | Example |
| --- | --- |
| `VITE_API_URL` | `https://northstar-api.onrender.com/api` |

Set `CLIENT_ORIGIN` to the exact Render static-site URL. If there are multiple origins, separate them with commas.

For SPA routes, the included `render.yaml` rewrites unmatched routes to `/index.html`.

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
