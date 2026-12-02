# Site and Web Correction Report

- **Date:** 2026-12-03
- **Repository:** `swapnilbuilds02/Kisan-Mitra`
- **Branch:** `main`
- **Commit message:** `refactor: separate public site and secure admin web architecture`
- **Related audit:** `docs/audits/SITE_WEB_ARCHITECTURE_AUDIT.md`

---

## 1. Initial Architecture Status

**INCORRECTLY MERGED.** The public marketing website and the private Owner/Admin console lived in the same Next.js application (`web/`):

- 13 public marketing routes (`/`, `/about`, `/features`, `/ecosystem`, `/farmer-services`, `/crops`, `/knowledge`, `/shops`, `/consultants`, `/plans`, `/contact`, `/privacy`, `/terms`) shared one project with `/admin`, `/login`, `/api/admin`, `/api/auth/*`.
- One root layout (`web/app/layout.tsx`), one public design system (`web/app/globals.css`) and one admin stylesheet (`web/app/styles.css`) were loaded together on every route.
- The public header linked directly to the in-app admin auth route `/login`.
- `site/` contained only a static pre-launch holding page (`site/holding`) and an unapproved static draft (`site/public-draft`), not the production public site.

The two applications could not be started, built, or deployed independently.

## 2. Final Architecture Status

**FULLY INDEPENDENT (structurally and at runtime).**

- `site/` is now an independent Next.js 16 application containing only public routes, public components, public design system, and public assets. It has its own `package.json`, `tsconfig.json`, `next-env.d.ts`, dev port, build output, and build command.
- `web/` is now an independent Next.js 16 application containing only the Owner/Admin console (`/admin`, `/login`, `/api/admin`, `/api/auth/*`), its own admin stylesheet, session logic, proxy guard, dev port, build output, and build command.
- No cross-imports exist between `site/` and `web/`.
- The public Site links to the separate admin application via an absolute `NEXT_PUBLIC_ADMIN_URL`; it hosts no admin authentication.

Residual (documented in §13): the admin app currently implements the existing partner-application review console plus auth/password flows. The broader admin modules listed in the requirements are not implemented in the pre-existing source and were not fabricated here.

## 3. Problems Discovered

1. Public marketing pages and private admin routes shared one Next.js project, root layout, global CSS, and build artifact.
2. The public header rendered an "Owner Console" link to the admin auth route inside the same app.
3. `web/app/admin/page.tsx` protected `/admin` only by checking cookie **presence**; it did not validate the session server-side.
4. No centralized route guard existed for `/admin`.
5. Three competing public-site sources existed: `web/app/*`, `site/public-draft/*`, and `site/holding`.
6. Public-site QA artifacts (`web/capture-*.js`, `web/verify-*.js`, `web/visual-verification/`) were placed inside the admin application.
7. `site/public-draft/` contained an embedded Opera browser profile (`.opera-audit-profile/`) and audit screenshots.

## 4. Root Causes

- The public marketing site was built directly on top of the Owner console's Next.js scaffold instead of as a separate application.
- A single root layout and global stylesheet were reused for both audiences, coupling public design to admin routes.
- Route protection relied on page/client checks rather than a centralized guard and server-side session validation.
- The static holding/draft work and the Next.js public pages evolved in parallel without a final consolidation decision.

## 5. Files Created

- `site/package.json`
- `site/package-lock.json`
- `site/tsconfig.json`
- `site/next-env.d.ts`
- `site/.env.example`
- `site/README.md`
- `site/app/layout.tsx`
- `site/app/icon.png`
- `site/public/kisan-mitra-logo.png`
- `web/app/page.tsx` (root redirect to `/admin`)
- `web/proxy.ts` (centralized `/admin` guard + security headers; Next 16 proxy convention)
- `docs/audits/SITE_WEB_ARCHITECTURE_AUDIT.md`
- `docs/audits/SITE_WEB_CORRECTION_REPORT.md`

## 6. Files Updated

- `web/app/layout.tsx` — admin-only metadata, `noindex`, admin stylesheet only.
- `web/app/admin/page.tsx` — server-side session validation against the backend before rendering the dashboard; forged access cookies redirect to `/login`.
- `web/package.json` — renamed to `kisan-mitra-admin-web`; dev/start on port `3001`.
- `web/README.md` — documented admin-only scope.
- `web/.env.example` — clarified server-only `AUTH_API_URL`.
- `site/components/header.tsx` — "Owner Console" now links to the separate admin app via `NEXT_PUBLIC_ADMIN_URL`.

## 7. Files Relocated

Moved from `web/` to `site/` (Git-tracked renames, history preserved):

- `web/app/page.tsx` → `site/app/page.tsx`
- `web/app/{about,consultants,contact,crops,ecosystem,farmer-services,features,knowledge,plans,privacy,shops,terms}/` → `site/app/...`
- `web/app/globals.css` → `site/app/globals.css`
- `web/components/{header,footer,button,card}.tsx` → `site/components/...`

## 8. Files Deleted and Reasons

No tracked application source was deleted outright. All removals from `web/` were relocations to `site/` (the public pages, public components, and public design system). The admin app retains its own `app/styles.css`, `lib/server-auth.ts`, `app/admin`, `app/login`, and API routes.

The following are **not deleted** because they are pre-existing untracked user/QA data and safe removal was not authorized:

- `site/public-draft/` (including `.opera-audit-profile/`) — legacy static draft and browser QA state.
- `site/holding/` — retained pre-launch holding page.
- `web/capture-*.js`, `web/verify-*.js`, `web/visual-verification/` — public-site QA artifacts still in the admin app.

A recovery copy of all moved `web/` source exists at `RECOVERY_WORKSPACE/pre_site_web_split_20261203/` (gitignored).

## 9. Before / After Folder Structure

**Before**

```text
web/
├── app/ (13 public pages + admin + login + api)  # merged
├── components/ (public)
├── lib/server-auth.ts
├── app/globals.css (public) + app/styles.css (admin)
└── package.json (one build/deploy)

site/
├── holding/ (static)
└── public-draft/ (static draft)
```

**After**

```text
site/                         # PUBLIC SITE (independent)
├── app/                      # 13 public routes + layout + globals.css + icon
├── components/               # header, footer, button, card
├── public/                   # logo
├── package.json / tsconfig.json / next-env.d.ts
├── holding/                  # retained pre-launch holding page
└── public-draft/             # retained static draft (QA/archive)

web/                          # OWNER/ADMIN (independent)
├── app/
│   ├── layout.tsx            # admin metadata + styles.css
│   ├── page.tsx              # redirect -> /admin
│   ├── admin/                # protected dashboard
│   ├── login/                # admin auth UI
│   ├── api/admin/            # protected admin API
│   ├── api/auth/[action]/    # admin auth API
│   └── styles.css            # admin styles
├── lib/server-auth.ts
├── proxy.ts                  # /admin guard + security headers
├── public/                   # admin logo
└── package.json / tsconfig.json / next-env.d.ts
```

## 10. Development Commands and URLs

| App | Command | URL |
| --- | --- | --- |
| Public Site | `cd site` → `npm install` → `npm run dev` | `http://localhost:3000` |
| Owner/Admin Web | `cd web` → `npm install` → `npm run dev` | `http://localhost:3001` |

Production: `npm run build` then `npm run start` in each folder.

> During verification, port `3001` was occupied by an unrelated local FreeLLMAPI process, so the admin app was verified on `http://localhost:3101` without touching that process. The configured admin port remains `3001`.

## 11. Build Results

Both builds were actually executed on 2026-12-03.

| App | Typecheck | Production build |
| --- | --- | --- |
| Site | `tsc --noEmit` — **passed** | `next build` — **passed**, 16 static pages generated (`/`, `/about`, `/consultants`, `/contact`, `/crops`, `/ecosystem`, `/farmer-services`, `/features`, `/knowledge`, `/plans`, `/privacy`, `/shops`, `/terms`, `/icon.png`, `/_not-found`) |
| Web | `tsc --noEmit` — **passed** (after clearing stale generated `.next` types) | `next build` — **passed**, routes `/`, `/_not-found`, `/admin`, `/api/admin`, `/api/auth/[action]`, `/login`; `ƒ Proxy (Middleware)` present |

## 12. Authentication and Security Verification

Both apps were started simultaneously (Site `:3000`, Admin `:3101`) and probed with HTTP requests.

| Check | Result |
| --- | --- |
| Site `/` , `/about`, `/features`, `/crops` without login | **200** |
| Site `/admin` and `/login` (must not exist in public app) | **404** |
| Web `/` | **307** → `/admin` |
| Web `/admin` with no cookies | **307** → `/login` (proxy guard) |
| Web `/admin` with forged `km_access` cookie (no refresh) | **307** → `/login` (server-side session validation) |
| Web `/admin` with forged `km_refresh` cookie | **200** data-free shell; client immediately calls `/api/auth/me`, which rejects the invalid session (no private data) |
| Web `/login` | **200** |
| Web `/about` (public page must not exist in admin app) | **404** |
| Web `/api/admin` without session | **401** |
| Web `/api/auth/me` without session | **401** |
| Web `/api/auth/csrf` | **200** |

Preserved security controls: HttpOnly/SameSite=Strict cookies, CSRF + same-origin mutation checks, backend role check (`admin`/`super_admin`), 5-minute password reauth proof for partner decisions, refresh-token rotation, `no-store` caching, and `noindex` metadata on the admin app. No secrets were found in either app; `.env*` remains gitignored.

## 13. Remaining Issues

1. **Admin shell on forged refresh cookie.** A forged `km_refresh` cookie renders the data-free dashboard shell until the client's `/api/auth/me` call fails. All data APIs still enforce backend authentication/role checks. This preserves the existing refresh-rotation UX; a stricter server-side rotation would require a dedicated route/proxy refresh design.
2. **Admin module coverage.** The pre-existing admin app implements partner-application review, auth, and password change. Farmer management, shop/consultant management beyond applications, subscription management, AI knowledge management, analytics, monitoring, audit-log UI, and settings are not implemented in the existing source and were not fabricated.
3. **Legacy public drafts.** `site/holding` and `site/public-draft` remain in the tree. `site/public-draft/.opera-audit-profile/` is local browser QA junk and should be removed by the owner when the draft is archived.
4. **QA artifacts in admin app.** `web/capture-*.js`, `web/verify-*.js`, and `web/visual-verification/` remain (pre-existing, untracked). They should be moved to a public-site QA folder or removed when no longer needed.
5. **Backend test failures (pre-existing, unrelated).** `python -m pytest backend/tests -q` → **159 passed, 13 skipped, 3 failed**. The 3 failures are in `backend/tests/test_postgres_test_guard.py` and are caused by a pre-existing uncommitted change in `backend/tests/postgres_test_guard.py` that adds `REVOKE`/`DROP ROLE` calls without updating the fake driver row sequence. No backend file was modified by this task.

## 14. Unverified Items

- End-to-end Owner login against a live backend was **not** executed (`AUTH_API_URL` is not configured in this environment).
- Browser-based responsive/visual regression of the relocated public site was **not** re-run; only typecheck and production builds were executed. The pages are the same source that previously produced the reference-comparison screenshots.
- Production deployment, custom domains, TLS, and hosting configuration were **not** performed.
- Mobile application behavior was not re-tested; no mobile files were modified.

## 15. Git Commit and Push Status

- Correction commit: **`9d7d4ba`** — `refactor: separate public site and secure admin web architecture`
- Branch: **`main`**
- Push target: `origin` → `https://github.com/swapnilbuilds02/Kisan-Mitra.git`
- Push result: **success** — `9577137..9d7d4ba  main -> main`; `origin/main` verified at `9d7d4ba`.
- Pre-existing local commit `e163d97` (`docs: D2-08/D3-02 documentation checkpoint`) was already ahead of origin and was included in the push.
- This report's Git-status metadata was committed in a follow-up documentation commit after the push above.

Only Site/Web/audit files were staged. Pre-existing unrelated working-tree changes (brand assets, backend, mobile lockfile, holding-page assets, web QA artifacts) were preserved and left unstaged.

---

## Final Verdict

**Site and Web are now independently functional.** The public Site and the secure Owner/Admin Web are separate Next.js applications with independent entry points, routing, layouts, CSS, dependencies, build commands, and development ports. Both start and build successfully and can run simultaneously. Public routes work without login; admin routes require authentication and private APIs reject unauthenticated requests. Backend, database, and mobile modules were not modified.
