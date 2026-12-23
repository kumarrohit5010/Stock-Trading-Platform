# Full-Stack Stock Trading Platform

This project contains three independent applications:

| Folder | Application | Suggested host |
| --- | --- | --- |
| `backend/` | Express API, MongoDB, OTP email, and authentication | Render or Railway |
| `frontend/` | Landing pages, signup, and login | Vercel |
| `dashboard/` | Authenticated trading dashboard | Vercel |

There is no root `package.json`. Install dependencies and run commands from
the application folder you are working with.

## Requirements

- Node.js **20.19 or newer** and npm.
- MongoDB, either a local instance or MongoDB Atlas.
- Gmail SMTP credentials to send signup verification codes. Use a Gmail
  App Password with two-step verification enabled.

## Authentication flow

1. A new user submits their profile on `/signup`.
2. The backend emails a one-time verification code. The user verifies the code
   and sets a password to create the account.
3. After successful signup, the user is signed in and redirected to the
   dashboard.
4. Existing users sign in on `/login` with their email and password. A valid
   login opens the dashboard.
5. The dashboard checks the authenticated session and redirects signed-out
   visitors to the login page. Logout clears the session cookie.

## Run locally (PowerShell)

Create a separate PowerShell terminal for each app. For each folder, copy its
example environment file, fill in the required values, then install and start
the app.

### 1. Backend

```powershell
Set-Location .\backend
Copy-Item .env.example .env
notepad .env
npm install
npm run dev
```

Set `MONGO_URL`, `TOKEN_KEY`, `EMAIL_USER`, and `EMAIL_PASS` in `backend/.env`.
The backend listens on port `3002` by default. `FRONTEND_URLS` should contain
the frontend and dashboard origins in production, separated by commas and
without trailing slashes. The backend health check is `/health`.

### 2. Frontend

```powershell
Set-Location .\frontend
Copy-Item .env.example .env
npm install
npm start
```

The frontend runs on `http://localhost:3000`. Its `.env` values are:

- `API_URL` — backend base URL.
- `DASHBOARD_URL` — dashboard base URL.

### 3. Dashboard

```powershell
Set-Location .\dashboard
Copy-Item .env.example .env
npm install
$env:PORT = "3001"
npm start
```

The dashboard runs on `http://localhost:3001`. Its `.env` values are:

- `API_URL` — backend base URL.
- `LOGIN_URL` — frontend login page URL.

For signup OTP delivery, use a real Gmail address and App Password in the
backend environment. The sample `.env.example` values are placeholders and
must be replaced.

## Environment variables

### Backend

| Variable | Purpose |
| --- | --- |
| `NODE_ENV` | Set to `development` locally and `production` when deployed. |
| `PORT` | Optional API port; defaults to `3002`. |
| `MONGO_URL` | MongoDB connection string. |
| `TOKEN_KEY` | Long, private secret used to sign authentication tokens. |
| `EMAIL_USER` | Gmail address used to send signup OTP codes. |
| `EMAIL_PASS` | Gmail App Password; do not use your regular Gmail password. |
| `FRONTEND_URLS` | Comma-separated frontend and dashboard origins allowed by CORS. |

### Frontend and dashboard

These variables are read at build time. Set the deployed URLs in each hosting
provider's environment settings and redeploy after changing them.

| App | Variable | Purpose |
| --- | --- | --- |
| Frontend | `API_URL` | Deployed backend base URL. |
| Frontend | `DASHBOARD_URL` | Deployed dashboard base URL. |
| Dashboard | `API_URL` | Deployed backend base URL. |
| Dashboard | `LOGIN_URL` | Deployed frontend URL ending in `/login`. |

Production deployments should use HTTPS. Configure the backend CORS allowlist
with the exact frontend and dashboard origins.

## Deploy

Deploy each app independently, with its folder set as the deployment root:

- `backend/`: install with `npm install`, start with `npm start`; configure the
  backend variables above.
- `frontend/`: Create React App build command `npm run build`, output folder
  `build`; configure `API_URL` and `DASHBOARD_URL`.
- `dashboard/`: Create React App build command `npm run build`, output folder
  `build`; configure `API_URL` and `LOGIN_URL`.

The frontend and dashboard builds stop if their required URL variables are
missing, preventing a production build from silently using localhost.

## Optional sample data

From `backend/`, run `npm run seed` to add sample Holdings and Positions data.
