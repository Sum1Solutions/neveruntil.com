# NeverUntil

A minimal React + Vite + Tailwind site ready for Cloudflare Pages.

## Local dev

1. Install Node 18+.
2. Install deps:
   ```bash
   npm install
   ```
3. Start dev server:
   ```bash
   npm run dev
   ```

## Build

```bash
npm run build
```
Outputs to `dist/`.

## Deploy to Cloudflare Pages

- Project name: `neveruntil`
- Framework preset: `Vite`
- Build command: `npm run build`
- Build output directory: `dist`

Connect this repo in Cloudflare Pages dashboard and set the above values. Or use `wrangler pages deploy dist` after building if you prefer CLI.
