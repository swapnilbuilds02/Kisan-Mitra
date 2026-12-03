# Local Development Setup (Owner/Admin Dashboard)

Status: verified on this machine 2026-12-03. This document contains **no secrets** — all
credentials live only in gitignored files (`.env`, `web/.env.local`, `.local-secrets/`).

## What exists on this machine

| Piece | Value |
|---|---|
| Persistent PostgreSQL | Windows service `postgresql-x64-16`, port **5432**, data dir `C:\Program Files\PostgreSQL\16\data` (starts with Windows; localhost uses trust auth — dev machine only) |
| Development database | **`km_local_dev`** with migrations `0001`–`0011` applied (owner `postgres`) |
| Service roles | `km_api` / `km_auth` (created by migrations, NOLOGIN) |
| Runtime logins | `km_api_login` (member of `km_api` only) and `km_auth_login` (member of `km_auth` only); passwords in `.env` |
| API env | `D:\Kisan Mitra APP\.env` (gitignored) — `DATABASE_URL`, `AUTH_DATABASE_URL`, `JWT_PRIVATE_KEY_PATH`, `JWT_PUBLIC_KEYS_JSON`, `JWT_ACTIVE_KID`, `OTP_PEPPER`, `PASSWORD_RATE_PEPPER` |
| JWT private key | `D:\Kisan Mitra APP\.local-secrets\jwt_private.pem` (gitignored) |
| Admin Web env | `web\.env.local` (gitignored) — `AUTH_API_URL=http://localhost:8000` |
| Migration-owner URL | **Not stored anywhere** — passed only on the provisioning command line (see below) |

The migration-owner connection is deliberately never placed in `.env`, so the running API
can never act as the migration owner (see `backend/README.md`).

## Exact restart commands

Open PowerShell in the repository root (`D:\Kisan Mitra APP`). If script execution is
restricted on your machine, prefix each command with
`powershell -ExecutionPolicy Bypass -File`.

### 1. PostgreSQL (usually already running — it is a Windows service)

```powershell
Start-Service postgresql-x64-16
```

### 2. Backend API on 127.0.0.1:8000 (console OTP window — keep it open)

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\local\Start-LocalBackend.ps1
```

### 3. Public Site on port 3000

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\local\Start-LocalSite.ps1
```

### 4. Owner/Admin Web on port 3001 (login at http://localhost:3001/login)

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\local\Start-LocalAdminWeb.ps1
```

Port 3001 must be free first. If an unrelated process occupies it, either stop that
process yourself or temporarily run the admin web on another port with
`npm run dev -- -p 3101` (and note that the Site's Owner Console link defaults to
`http://localhost:3001`).

### Stop only the Kisan Mitra services (never touches unrelated processes)

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\local\Stop-LocalServices.ps1
```

Restart order after a reboot: **1 → 2 → 3 → 4**.

## One-time health check

```powershell
Invoke-RestMethod http://127.0.0.1:8000/health/live     # alive
Invoke-RestMethod http://127.0.0.1:8000/health/ready     # ready (DB + OTP sender)
```

`/health/ready` returning `503 NOT_READY` means the backend was started without the
local dev entrypoint or `.env` is missing.

## Owner/Admin account: provisioning and enrollment

### A. Provision (only when no Owner account exists — run once)

As the migration owner, from the repository root. Replace the mobile number and name:

```powershell
$env:ADMIN_PROVISION_DATABASE_URL = 'postgresql://postgres@127.0.0.1:5432/km_local_dev'
python -m backend.app.admin_provision --bootstrap-owner --mobile <REGISTERED_MOBILE> --display-name <NAME>
$env:ADMIN_PROVISION_DATABASE_URL = $null
```

This only creates an **inactive, unverified** identity (role `super_admin`). It sets no
password and issues no session. The same command is also the answer to “how do I check
whether an account exists”: a duplicate mobile is refused, and you can confirm current
state without exposing any secret:

```powershell
psql -h 127.0.0.1 -U postgres -d km_local_dev -c "SELECT u.mobile_number, u.role, u.account_state, u.is_verified, p.activated_at IS NOT NULL AS activated FROM public.users u JOIN km_private.admin_provisioning p ON p.user_id = u.id;"
```

### B. Activate (mobile verification + password enrollment)

1. Keep the backend window (step 2 above) visible — OTP codes print there.
2. Run the secure enrollment prompt in a **separate** PowerShell window:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\local\Invoke-AdminEnrollment.ps1
```

3. Enter the mobile number, read the 6-digit OTP from the backend window, and type the
   password twice at masked prompts. The password never reaches the command line, any
   log, or this repository.
4. The script finishes by performing a real password login and asserting an active
   admin session (it never prints tokens).

Limits to remember: activation OTPs allow **2 requests per hour** per mobile/IP, codes
last **120 seconds** with up to 5 entry attempts, and the enrollment token is valid for
**10 minutes**, once.

### C. Sign in

Open **http://localhost:3001/login** and sign in with the mobile number and password.
If the dashboard redirects back to `/login`, check that the backend and
`web/.env.local` are running as above.

## Security rules for this repository

- Never commit `.env`, `web/.env.local`, `.local-secrets/`, OTP codes, or passwords.
- Never start production with `backend.local_dev_server`; deployments use
  `backend.app.main:app`, which fails closed without an injected OTP sender.
- The local dev server refuses non-loopback database URLs and binds 127.0.0.1 only.
- No public Admin registration exists or may be added; provisioning stays
  migration-owner-only.

## If the environment must be rebuilt

Database, roles, keys and peppers are regenerated by a one-off bootstrap run (ask the
AI agent to re-run it; it writes only gitignored files). The database persists across
reboots because it lives in the Windows PostgreSQL service. After a rebuild, the Admin
account must be re-provisioned (A) and re-activated (B).
