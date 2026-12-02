# Site and Web Architecture Audit

- **Date:** 2026-12-03
- **Repository:** `swapnilbuilds02/Kisan-Mitra`
- **Branch:** `main`
- **Scope:** Public Site (`site/`), Owner/Admin Web (`web/`), and their boundaries. Mobile and backend were inspected only for coupling and to confirm nothing is broken by a Site/Web correction.
- **Method:** Direct inspection of the working tree, `git status`, package manifests, route files, layouts, styles, authentication middleware, and assets. No completion report was trusted without source verification.

---

## 1. Current Architecture

The repository contains two frontend top-level folders, but they do **not** map cleanly onto the required public-site vs. secure-admin split.

| Folder | What it actually is | Framework |
| --- | --- | --- |
| `site/holding` | Static, unreleased-product holding page for `kisanmitraa.online` (Marathi). Plain HTML/CSS, no JS. Deployment metadata for Cloudflare Pages/Vercel. | Static HTML |
| `site/public-draft` | A separate static public-website draft (9 pages, `build-pages.py`, audit scripts). Contains an embedded Opera browser profile (`.opera-audit-profile/`) and audit screenshots. Untracked in Git. | Static HTML + Python build script |
| `web/` | A single Next.js 16 app that contains **both** the public marketing site (home, about, features, crops, ecosystem, farmer-services, knowledge, shops, consultants, plans, contact, privacy, terms) **and** the private Owner/Admin console (`/admin`, `/login`, `/api/admin`, `/api/auth/*`) with cookie auth, CSRF, refresh rotation and partner-application decisions. | Next.js (App Router) |

So the *intended* public Site is currently split across three places (a holding page, a static draft, and the public half of `web/`), while the *intended* Admin Web is fused into the same Next.js app as the public marketing pages.

**Classification: INCORRECTLY MERGED.** The public marketing application and the private administrative application share one Next.js project, one root layout, one global design system (`web/app/globals.css`), one route tree, one package manifest, one build command, and one deployment unit. They cannot be started, built, or deployed independently, and the public navigation links directly into the admin auth route.

---

## 2. Current Folder Structure (relevant subset)

```text
Kisan-Mitra/
├── site/
│   ├── holding/                     # static holding page (tracked)
│   │   ├── index.html, 404.html, styles.css, lang.js
│   │   ├── assets/ (logos, favicons, og-images)
│   │   ├── vercel.json, _headers, robots.txt, sitemap.xml
│   │   └── en/index.html
│   └── public-draft/                # untracked static public draft
│       ├── index.html, about.html, ecosystem.html, ... (9 pages)
│       ├── styles.css, pages.css, refinement.css, script.js
│       ├── content/, partials/, build-pages.py, preview.py
│       ├── audits/, *.png audit screenshots, *.cjs/*.py audit scripts
│       └── .opera-audit-profile/    # local browser QA state (junk)
│
├── web/                             # Next.js app: public + admin mixed
│   ├── app/
│   │   ├── page.tsx                 # PUBLIC home (Header/Footer)
│   │   ├── about, consultants, contact, crops, ecosystem,
│   │   │   farmer-services, features, knowledge, plans,
│   │   │   privacy, shops, terms   # PUBLIC marketing pages
│   │   ├── admin/page.tsx, AdminDashboard.tsx   # PRIVATE admin
│   │   ├── login/page.tsx                        # PRIVATE admin auth UI
│   │   ├── api/admin/route.ts                    # PRIVATE admin API
│   │   ├── api/auth/[action]/route.ts            # PRIVATE auth API
│   │   ├── layout.tsx               # shared root layout
│   │   ├── globals.css              # PUBLIC design system (662 lines)
│   │   └── styles.css               # ADMIN styles (53 lines)
│   ├── components/header.tsx, footer.tsx, button.tsx, card.tsx  # PUBLIC
│   ├── lib/server-auth.ts           # PRIVATE auth/session logic
│   ├── public/kisan-mitra-logo.png
│   ├── package.json, tsconfig.json, next-env.d.ts
│   └── visual-verification/ (screenshots + comparison)
│
├── mobile/                          # independent React Native app (untouched)
├── backend/                         # FastAPI + PostgreSQL + RLS (untouched)
└── docs/
```

---

## 3. Site Responsibilities (required)

Landing, About, Features/Services, Farmer benefits, AI capabilities, Contact, brand promotion, public information, SEO, responsive public design. No admin dashboard, no private farmer records, no admin controls, no confidential business logic, no admin authentication functionality.

**Current reality:** the public marketing content lives in `web/app/*` (Next.js), not in `site/`. `site/holding` is a pre-launch holding page; `site/public-draft` is an unapproved static draft. The Next.js public header exposes an "Owner Console" button that navigates to `/login` — an admin-auth route inside the same app.

## 4. Web Responsibilities (required)

Owner/Admin authentication, dashboard, farmer/shop/consultant management, application approvals, subscription management, AI knowledge management, analytics, monitoring, audit logs, administrative settings. No public marketing landing page, no promotional sections, no public admin registration, all private routes protected.

**Current reality:** `web/app/admin`, `web/app/login`, `web/app/api/admin`, `web/app/api/auth`, and `web/lib/server-auth.ts` implement the admin application correctly, but they share the app with 13 public marketing pages and the public design system.

---

## 5. Identified Overlaps

1. **Shared Next.js project** — public pages and admin console have the same `package.json`, `tsconfig.json`, `.next` build output, dev server, and deploy target.
2. **Shared root layout** — `web/app/layout.tsx` sets `"Kisan Mitra | Owner Console"` metadata and imports both the public design system and admin styles for every route.
3. **Shared global CSS** — `web/app/globals.css` is a public-site design system loaded on admin and login pages; `web/app/styles.css` is admin CSS loaded on public pages.
4. **Cross-application navigation** — the public `components/header.tsx` links to `/login` (admin auth) and labels it "Owner Console".
5. **Duplicate public content** — public pages exist in `web/app/*` (Next.js), `site/public-draft/*` (static), and `site/holding` (holding page). Three sources of truth.
6. **Shared asset** — `web/public/kisan-mitra-logo.png` is used by both public header/footer and admin header/login.

## 6. Incorrectly Placed Files

- All public page directories under `web/app/` belong in a public Site application, not the admin Web application.
- `web/app/page.tsx` (public marketing home) sits at the admin app root.
- `web/app/globals.css` (public design system) is imported by the admin root layout.
- `web/components/header.tsx`, `footer.tsx`, `button.tsx`, `card.tsx` are public components inside the admin app.
- `web/visual-verification/*` and `web/capture-*.js`, `verify-*.js` are public-site QA artifacts placed in the admin app.
- `site/public-draft/.opera-audit-profile/` is local browser QA state committed into the site tree (untracked).
- `site/public-draft/*.png` audit screenshots and `audits/` are QA evidence, not site source.

## 7. Duplicate Components

- Public navigation/footer exist in `web/components/*` and, in static form, in `site/public-draft/partials/` and `site/holding/index.html`.
- Brand logo exists in `web/public/`, `site/holding/assets/`, and `brand/KISAN-MITRA-BRAND/`.
- Favicons exist in `site/holding/assets/` and `brand/.../05-Favicon/`.

## 8. Authentication and Security Issues

| Finding | Severity | Notes |
| --- | --- | --- |
| Public and admin share one origin/app | High (architectural) | A public marketing bug can affect admin availability and vice-versa; no deployment isolation. |
| `web/app/admin/page.tsx` gates on cookie **presence** only | Medium | It redirects to `/login` when no cookie exists, but does not itself validate the session; real enforcement is in `/api/auth/me` and `/api/admin`. A forged cookie still cannot read data because APIs validate, but the page shell renders before the client check. |
| No route middleware for `/admin` | Medium | Protection is per-page/per-API, not centralized. Defense-in-depth missing. |
| Admin API is correctly hardened | — | CSRF + same-origin, HttpOnly/SameSite=Strict cookies, backend role check (`admin`/`super_admin`), 5-minute reauth proof for decisions. Preserve unchanged. |
| Public header links to admin auth | Low | Acceptable only as an external cross-link; must not embed admin auth in the public app. |
| Secrets | — | No secrets found in `web/`. `web/.env.example` documents server-only `AUTH_API_URL`. `.env*` is gitignored. |

## 9. Dependency Conflicts

- `web/` pins Next `16.3.8`, React `19.3.1`, TypeScript `5.9.3`, plus `playwright` (used only by public visual-verification scripts).
- `site/` has **no** `package.json`; it is not a runnable application. Its static drafts have no dependencies.
- No shared workspace, no root `package.json`, no monorepo tooling. Each frontend must be installed and run from its own folder.

## 10. Build and Deployment Issues

- There is no independent build for the public Site: it is either the public half of the `web` Next app, a static draft with no approved build, or a holding page.
- `web` builds one artifact containing public + admin routes; they cannot be deployed to different hosts or domains.
- Development port is implicit (Next default 3000) for the combined app; the static drafts use ad-hoc ports (`8765`, `8878`).
- Deployment config exists only for the holding page (`vercel.json`, `_headers`); the Next app has no deployment config and no documented split.

## 11. Files That Need Modification

- `web/package.json` — admin-only name/scripts/port; remove public-only QA dev tooling from the app (or isolate it).
- `web/app/layout.tsx` — admin metadata; import admin styles only.
- `web/app/page.tsx` — replace public home with a redirect to the admin console.
- `web/components/header.tsx` — (moved to Site) remove embedded admin auth coupling.
- `web/README.md` — document admin-only scope.
- `web/.env.example` — clarify admin-only backend URL.
- `site/holding` — leave as the pre-launch holding page (not the production public site).

## 12. Files That Need Relocation

Move from `web/` into a new independent `site/` Next.js application:

- `web/app/page.tsx` → `site/app/page.tsx`
- `web/app/{about,consultants,contact,crops,ecosystem,farmer-services,features,knowledge,plans,privacy,shops,terms}/` → `site/app/...`
- `web/app/globals.css` → `site/app/globals.css`
- `web/components/{header,footer,button,card}.tsx` → `site/components/...`
- `web/public/kisan-mitra-logo.png` → `site/public/kisan-mitra-logo.png` (keep a copy in `web/public/` for admin)

Keep in `web/` (admin): `app/admin/`, `app/login/`, `app/api/admin/`, `app/api/auth/`, `lib/server-auth.ts`, `app/styles.css`, `app/layout.tsx`.

## 13. Files Proposed for Deletion (with justification)

| Path | Justification |
| --- | --- |
| `web/app/{about,consultants,contact,crops,ecosystem,farmer-services,features,knowledge,plans,privacy,shops,terms}/` | Relocated to `site/`; leaving them in `web/` re-creates the merge. |
| `web/app/globals.css` | Relocated to `site/`; admin uses `styles.css`. |
| `web/components/{header,footer,button,card}.tsx` | Relocated to `site/`; admin has no dependency on them. |
| `web/capture-*.js`, `web/verify-*.js`, `web/visual-verification/` | Public-site QA artifacts misplaced in the admin app. **Not deleted** in this pass because they are pre-existing untracked/working-tree evidence; documented for owner disposition. |
| `site/public-draft/.opera-audit-profile/` | Local browser QA state, not site content. **Not deleted** in this pass because it is untracked user data; documented for safe removal. |

> No database migrations, secrets, backend, mobile, or brand source files are proposed for deletion. A recovery copy of all moved `web/` source is stored in the gitignored `RECOVERY_WORKSPACE/pre_site_web_split_20261203/`.

## 14. Recommended Corrected Architecture

```text
Kisan-Mitra/
├── site/                         # PUBLIC SITE (independent Next.js app)
│   ├── app/                      # public routes: /, /about, /features, ...
│   │   ├── layout.tsx            # public metadata + globals.css
│   │   └── globals.css           # public design system
│   ├── components/               # public header/footer/button/card
│   ├── public/                   # public assets (logo)
│   ├── package.json              # dev on :3000, own build
│   ├── tsconfig.json, next-env.d.ts
│   ├── holding/                  # retained pre-launch holding page
│   └── public-draft/             # retained static draft (QA/archive)
│
├── web/                          # OWNER/ADMIN WEB (independent Next.js app)
│   ├── app/
│   │   ├── layout.tsx            # admin metadata + styles.css
│   │   ├── page.tsx              # redirect -> /admin
│   │   ├── admin/                # protected dashboard
│   │   ├── login/                # admin auth UI
│   │   ├── api/admin/            # protected admin API
│   │   ├── api/auth/[action]/    # admin auth API
│   │   └── styles.css            # admin styles
│   ├── lib/server-auth.ts        # admin session logic
│   ├── middleware.ts             # /admin guard + security headers
│   ├── public/                   # admin logo
│   ├── package.json              # dev on :3001, own build
│   └── tsconfig.json, next-env.d.ts
│
├── mobile/                       # untouched
├── backend/                      # untouched
└── docs/
```

**Boundaries to enforce:**
- `site/` must not import `web/` code; `web/` must not import `site/` code.
- No shared build output or dependency installation.
- Admin auth routes and APIs exist only in `web/`.
- Public navigation may link out to the admin app via an absolute URL, but must not host admin auth.
- Shared brand assets may be duplicated explicitly per app (allowed), not imported across apps.

---

## Evidence Summary

- `web/package.json` is named `kisan-mitra-owner-web` yet the app contains 13 public marketing routes.
- `web/app/layout.tsx` sets `"Kisan Mitra | Owner Console"` and imports the public design system for all routes.
- `web/components/header.tsx:57-63` renders an "Owner Console" link to `/login` inside the public header.
- `web/app/admin/page.tsx` and `web/app/api/admin/route.ts` prove the admin app lives in the same Next project as the public pages.
- `site/holding/README.md` and `site/public-draft/UNIT_1_4_HANDOVER.md` prove the public site is otherwise a static draft/holding page, not an independent production app.
- `git status` shows the working tree already contains unrelated, uncommitted owner changes; the correction must not discard them.
