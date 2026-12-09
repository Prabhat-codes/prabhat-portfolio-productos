# Prabhat Namdharani · Portfolio — Product OS (dark, command palette)

Next.js 16 + Tailwind 4 + Motion. One of four portfolio versions.

- `/` home, `/blog` writing, `/admin` editor (Supabase auth)
- Content defaults: `src/content/content.ts`
- Supabase tables for this version: `v2_productos_content`, `v2_productos_posts` (see `supabase/schema.sql`)

## Env vars
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
NEXT_PUBLIC_SITE_KEY=v2_productos
NEXT_PUBLIC_ADMIN_EMAILS=prabhat.namdharani@gmail.com
```

## Run
```
npm install
npm run dev
```
