# Kisan Mitra AI — Public Site

Independent public marketing website for Kisan Mitra AI.

- Framework: Next.js 16 (App Router), React 19
- Routes: `/`, `/about`, `/features`, `/ecosystem`, `/farmer-services`, `/crops`, `/knowledge`, `/shops`, `/consultants`, `/plans`, `/contact`, `/privacy`, `/terms`
- No admin dashboard, no private farmer data, no authentication routes.

## Development

```sh
cd site
npm install
npm run dev      # http://localhost:3000
```

## Production build

```sh
npm run build
npm run start    # http://localhost:3000
```

## Configuration

Copy `.env.example` to `.env.local` if you need to point the "Owner Console" cross-link at a
deployed admin application. The default is `http://localhost:3001`.

```sh
NEXT_PUBLIC_ADMIN_URL=http://localhost:3001
```

The Owner Console link navigates to the separate admin application (`web/`). This site does not
host admin authentication or admin routes.
