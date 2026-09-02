# When Schrödinger Meets Ada — V0

Static-first Next.js site using TypeScript + Tailwind CSS, designed for Cloudflare Pages.

## Run locally

```bash
npm install
npm run dev
```

## Static export

`next.config.ts` uses `output: "export"`. Run:

```bash
npm run build
```

Next.js will create an `out/` directory.

## Cloudflare Pages

- Framework preset: Next.js (Static HTML Export) or custom
- Build command: `npm run build`
- Output directory: `out`
- Initial free subdomain: `your-project.pages.dev`

## Brand assets

- `public/brand-hero.png`: official hero artwork; keep unchanged.
- `public/cat-mark.png`: cropped mascot mark for the header.

## Content areas

- Notes
- Opportunities
- Sharing Tools & Hints
- About
- Story CTA

## V5 brand update
- `public/brand-hero.png` is the current official brand artwork with the yellow rubber duck.
- The homepage CTA copy was updated to the latest approved wording.
