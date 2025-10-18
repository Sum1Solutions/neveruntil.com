# NeverUntil Project Plan

## Project structure
- **Root**: `package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`
- **Entry**: `index.html`, `404.html`
- **Public assets**: `public/` (`favicon.svg`, `_redirects` for SPA fallback)
- **Source**: `src/`
  - `main.jsx` (bootstraps React)
  - `App.jsx` (all UI/components in one file for now)
  - `index.css` (Tailwind entry)

## Dependencies
- **Runtime**: `react`, `react-dom`
- **Build/Dev**: `vite`, `@vitejs/plugin-react`, `tailwindcss`, `postcss`, `autoprefixer`
- **Node**: 18+ recommended

## API endpoints
- None. Static SPA deployed on Cloudflare Pages. No server-side code.

## UI/UX design
- **Look**: Dark, minimal, with ocean/moon hero using Unsplash images.
- **Components**: `DefinitionModal`, `HeroMoon`, main content sections.
- **Interactions**: Modal open/close, "Finger → Moon" toggle with randomized example strings.
- **Accessibility**: Semantic headings; modal is portal-less (acceptable for small app). Future: focus trap/escape handling.

## State management
- Local component state via `useState`. No global store needed at current scope.

## Testing strategy (future)
- **Unit**: Component rendering with `vitest` + `@testing-library/react`.
- **E2E**: `playwright` basic render and modal toggle.
- **Lighthouse**: CI step for performance/a11y budgets.

## Build & deploy
- **Build command**: `npm run build`
- **Output dir**: `dist/`
- **Cloudflare Pages**: Framework preset `Vite`. `_redirects` ensures SPA routing; `404.html` mirrors entry.
- **Domain**: Attach `neveruntil.com` in Pages; set DNS to Cloudflare; map project to custom domain.

## Scalability & future work
- **Code split**: If pages/components grow, split `App.jsx` and lazy-load sections.
- **Image policy**: Consider local hero images or an allowlist proxy to avoid third-party variability.
- **Analytics**: Add lightweight analytics (e.g., Cloudflare Zaraz) if desired.
- **SEO**: Add meta tags/Open Graph; consider a small `routes` doc if adding more pages.
- **A11y**: Proper modal focus management, ESC to close, ARIA roles.
