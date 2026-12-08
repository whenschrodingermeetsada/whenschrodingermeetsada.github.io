# When Schrödinger Meets Ada — Codex Project Instructions

## Project purpose

This is a personal tech-career publication about:

- job-search progress and interview diaries
- software-engineering interview preparation
- coding and data structures & algorithms
- system design
- AI tools and practical experiments
- career transitions
- useful fellowships, returnships, apprenticeships, and learning opportunities

The site should feel personal, smart, funny, warm, curious, and slightly chaotic — never corporate or generic.

## Tech stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Static export (`output: "export"`)
- GitHub as source control
- GitHub Pages as the current deployment target: https://whenschrodingermeetsada.github.io/

Keep the project compatible with static export unless the user explicitly approves changing the deployment architecture.

## Publishing workflow

The author should not need to write HTML or JSX for normal articles.

Article content lives in:

`content/articles/`

Each article is a Markdown `.md` file with frontmatter metadata. The reusable route:

`app/articles/[slug]/page.tsx`

renders all articles. The homepage automatically reads published article metadata and shows it in Latest Notes.

Do not move ordinary article writing back into React components.

Example article:

```md
---
title: "Why Job Hunting Feels Like a Full-Time Job — Especially in Tech"
author: "Regiane Nascimento"
category: "Career"
date: "2026-09-09"
dateLabel: "September 2026"
excerpt: "A short summary for the homepage card."
readTime: "8 min read"
doodle: "JOB?"
heroImage: "/mascot-cat-duck.png"
heroAlt: "When Schrödinger Meets Ada mascots"
---

Normal article text starts here.

## A section heading

More normal text.
```

## Visual identity

Brand name: **When Schrödinger Meets Ada**

Primary visual system:

- black and white base
- bright green accent, approximately `#08bd35`
- hand-drawn/comic editorial energy
- thick black outlines
- rounded cards
- offset black/green shadows
- clean white or very light backgrounds
- modern tech-blog aesthetic
- friendly and humorous, never childish
- avoid generic purple/blue AI gradients

Do not visually redesign the site unless the user explicitly asks for a redesign.

## Mascot identity

The mascots are part of the brand and must remain recognizable from image to image.

### Cat

- original cute fluffy black-and-white cartoon cat
- large, wide surprised eyes
- prescription glasses sitting low on the tip of the nose
- cat looks over the top of the glasses
- slightly startled, curious, mildly frantic expression
- intelligent, playful, mildly chaotic coding energy
- expressive black outlines
- minimal shading
- consistent face shape, eye proportions, ear shape, glasses shape/placement, whiskers, fluffy fur, body proportions, line thickness, and expression language

### Duck

- yellow rubber duck
- pink bow around the neck
- same supporting illustration language as the cat

Do not replace these mascots with a generic cat or generic duck. Do not copy external memes or illustrations.

## Homepage

Preserve the current homepage design unless explicitly asked to change it.

Current sections:

- Header
- Hero
- Latest Notes
- Opportunities
- Sharing Tools & Hints
- About
- Tell Us a Real Story CTA
- Footer

Preserve existing typography, spacing, green accent, comic borders, shadows, and mobile responsiveness.

## Content voice

Regiane Nascimento is an experienced backend software engineer with a background
in physics. Do not describe her as entering software engineering for the first
time or working toward starting a software career. Use "several years of
experience" in evergreen biographical copy rather than a fixed year count.

Articles should read like natural native English:

- thoughtful
- conversational
- mildly humorous
- practical
- personal without oversharing
- candid but not cynical
- useful to readers

Avoid generic AI-style career advice and inflated motivational language.

Keep the author's English direct and conversational. Avoid stock contrasts such
as "It's not about X; it's about Y", repeated three-part slogans, and generic
inspirational conclusions. Never invent personal anecdotes or motivations; ask
Regiane when a passage needs details from her experience. Prefer "job hunting"
in conversational prose, with a hyphen when it modifies a noun (for example,
"the job-hunting process"). Keep About changes unpublished until she approves.

## Current first article

Title: **Why Job Hunting Feels Like a Full-Time Job — Especially in Tech**

Author: **Regiane Nascimento**

Topic: the hidden workload of tech job searching — résumé tailoring, applications, study, different interview formats, silence/rejection, and making preparation more strategic.

## Implementation principles

- Prefer reusable React components over duplicated page markup.
- Keep ordinary content in Markdown.
- Keep TypeScript types explicit and simple.
- Preserve accessibility and responsive behavior.
- Avoid adding dependencies unless they materially simplify the product.
- Do not introduce a CMS unless the user asks for one.
- Do not change hosting/deployment architecture without discussing it first.
- Before major changes, inspect the current implementation and explain the intended impact.
- Run type-check/build checks after meaningful code changes when the environment supports it.

## Useful commands

```bash
npm install
npm run dev
npm run build
```

The static production output is generated in `out/`.
