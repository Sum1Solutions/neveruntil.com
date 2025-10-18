# NeverUntil

> You'll never touch the moon until you realize what you are pointing at.

A minimal React + Vite + Tailwind site ready for Cloudflare Pages.

## Concept & Purpose

- **Idea**: “Don’t mistake the finger pointing at the moon for the moon itself.” Thoughts point at life; direct experience is life.
- **Purpose**: Offer short, practical exercises that help users notice the difference between thought (the “finger”) and present-moment sensation (the “moon”), especially in moments of emotional pain or craving, to reduce secondary suffering.
- **Approach**: Correlated pairs present a thought and a matching direct experience. A simple 3-step flow guides users to:
  1) See the finger (name the thought/craving).
  2) Recognize finger, not moon (notice it’s a thought, with a brief insight).
  3) Feel the moon (land in one concrete sensation; include gratitude/compassion if it arises).

## How It Works (UI overview)

- **Hero**: Zen saying as the main callout. Optional modal explains metaphor vs analogy.
- **Practice**: Side-by-side panels for `Finger (Thought)` and `Moon (Direct Experience)`.
- **Correlated pairs**: A curated library across categories (Craving, Social, Pain, Aging) with difficulty tiers (Easy → Hard). Defaults to All/All. “New Examples” advances sequentially.
- **Insights**: Pair-specific guidance connects the thought to sensation.
- **Ask a question**: Opens a modal that captures current context (finger, moon, steps, insight). Payload is logged for now and intended to be sent later via Cloudflare Workers AI + AI Gateway.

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
