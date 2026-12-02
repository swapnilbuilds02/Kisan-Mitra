# Owner/Admin Web application

Independent, secure administrative application for Kisan Mitra AI.

- Framework: Next.js 16 (App Router), React 19
- Routes: `/` (redirects to `/admin`), `/admin` (protected dashboard), `/login` (admin auth)
- API: `/api/auth/[action]`, `/api/admin` (server-side proxy to the backend)
- No public marketing pages. Admin routes are protected by `proxy.ts` and server-side session checks.

## Development

```sh
cd web
npm install
npm run dev      # http://localhost:3001
```

## Production build

```sh
npm run build
npm run start    # http://localhost:3001
```

## Configuration

Copy `.env.example` to `.env.local` and set the server-only backend URL:

```sh
AUTH_API_URL=http://localhost:8000
```

`AUTH_API_URL` must be HTTPS outside localhost. Browser requests use same-origin route handlers;
`AUTH_API_URL` is server-only. Access and refresh credentials are kept in `HttpOnly`,
`SameSite=Strict` cookies with `Secure` in production. Mutations require a same-origin request plus a
CSRF cookie/header. The server checks the backend session and Admin role before returning private
data. Partner decisions require a five-minute, password-verified proof bound to the current Admin
session. No public Admin registration or production Owner credential is created.
