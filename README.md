# When Schrödinger Meets Ada — V8

A personal tech-career blog built with **Next.js, React, TypeScript, Tailwind CSS, and Markdown**.

The project is designed so ordinary articles can be published without writing HTML or JSX.

## What changed in V8

V8 keeps the V7 website and visual design intact, while making the project easier to continue in Codex.

- Correct V8 project/folder naming
- `AGENTS.md` with durable instructions for Codex
- Markdown article workflow preserved
- Reusable React homepage and article components preserved
- Static export for Cloudflare Pages preserved
- Old standalone preview artifacts removed to avoid confusion
- Documentation cleaned up for local development and publishing

## Run locally

From the project folder:

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Production build

```bash
npm run build
```

Because `next.config.ts` uses static export, the finished site is generated in:

```text
out/
```

Preview the production build locally with `npm start` at `http://localhost:3000`.
Set `PORT` to use a different port. Run `npm run build` again after content changes.

## Write a new article

Create one Markdown file inside:

```text
content/articles/
```

For example:

```text
content/articles/how-i-study-dsa.md
```

Then write:

```md
---
title: "How I Study DSA Without Solving Random Problems"
author: "Regiane Nascimento"
category: "Coding"
date: "2026-10-25"
dateLabel: "October 2026"
excerpt: "A topic-based way to make interview practice more useful."
readTime: "7 min read"
doodle: "DSA"
heroImage: "/mascot-cat-duck.png"
heroAlt: "When Schrödinger Meets Ada mascots studying algorithms"
---

Write naturally here.

No `<p>` tags. No JSX. No article-specific React page.

## First section

Continue writing normally.

You can use **bold text**, lists, links, headings, and block quotes.
```

The filename becomes the URL slug automatically:

```text
content/articles/how-i-study-dsa.md
```

becomes:

```text
/articles/how-i-study-dsa/
```

The article metadata is also used by the homepage **Latest Notes** section.

See `HOW_TO_ADD_ARTICLES.md` for a ready-to-copy template.

## Project structure

```text
app/
  articles/[slug]/page.tsx     Dynamic article route
  layout.tsx
  page.tsx                     Homepage composition

components/
  article/                     Reusable article components
  home/                        Reusable homepage sections
  Header.tsx
  SectionHeader.tsx

content/
  articles/                    Write new posts here

lib/
  articles.ts                  Reads Markdown/frontmatter

public/                        Brand and mascot assets

AGENTS.md                      Codex project instructions
```

## Working with Codex

Open this entire folder/repository in Codex and start with:

> Read `AGENTS.md` first. Inspect the project before making changes. Preserve the current visual design and Markdown publishing workflow unless I explicitly ask you to change them.

Codex should treat `AGENTS.md` as the durable source of project requirements.

## Deployment

The site is published on GitHub Pages at https://whenschrodingermeetsada.github.io/.
The workflow in `.github/workflows/deploy.yml` builds and deploys the static
`out/` directory when changes are pushed to `main`. See `DEPLOYMENT.md` for details.

Typical build command:

```text
npm run build
```

Output directory:

```text
out
```
