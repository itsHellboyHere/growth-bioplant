# Growth Bioplant — Website

Next.js (App Router) · JavaScript · CSS Modules · no Tailwind / no TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Structure

```
src/
  app/            # routes, layout, icons, manifest, robots, sitemap
  components/     # one folder per component (Component.js + Component.module.css)
  lib/site.js     # brand name, colors, URL — single source of truth
public/
  brand/logo.png  # full transparent logo
  icons/          # PWA icons (192, 512, maskable)
```

## Env

`NEXT_PUBLIC_SITE_URL` — production URL (optional; falls back to the Vercel production URL).
