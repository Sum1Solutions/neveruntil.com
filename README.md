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

## Future: Media click-through (moon/earth perspective)

- **Idea**: Let users click images/GIFs to open short videos that contrast perspectives, e.g., seeing Earth from the Moon vs being here on Earth. The aim is to reinforce the site’s core idea: it’s reassuring to land in direct experience (here) rather than only looking at it from a distance (the cold of space).
- **Reference video**: https://youtu.be/CFrP6QfbC2g?si=LOVz2Wm-lSOyzSbE
- **Planned UI**: Clickable hero or gallery tiles that open a lightweight modal player.
- **Notes**: For CF Pages, prefer native `<video>`/YouTube embed; lazy-load to keep TTI fast.
