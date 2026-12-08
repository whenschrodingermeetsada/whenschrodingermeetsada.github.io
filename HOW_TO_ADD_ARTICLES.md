# How to add an article

You do **not** need to create a new React page, edit `app/page.tsx`, or write HTML for a normal article.

## 1. Create one Markdown file

Create a file in:

```text
content/articles/
```

Example:

```text
content/articles/my-interview-prep-strategy.md
```

The filename becomes the URL:

```text
/articles/my-interview-prep-strategy/
```

## 2. Copy this template

```md
---
title: "Your Article Title"
author: "Regiane Nascimento"
category: "Career"
date: "2026-10-25"
dateLabel: "October 2026"
excerpt: "A short description that will appear on the homepage card."
readTime: "7 min read"
doodle: "NOTE"
heroImage: "/mascot-cat-duck.png"
heroAlt: "Describe the illustration for accessibility"
---

Start writing your article normally here.

## Your first section

No HTML is required.

You can make text **bold** or *italic*.

You can create lists:

- First idea
- Second idea
- Third idea

You can also use a block quote:

> A useful sentence you want to emphasize.
```

## 3. Save the file

If `npm run dev` is already running, refresh the site.

Your new article should automatically:

- get its own `/articles/.../` page
- use the reusable article design
- appear in Latest Notes using its frontmatter

## Frontmatter fields

- `title`: article title
- `author`: currently `Regiane Nascimento`
- `category`: e.g. Career, Interviews, Coding, AI
- `date`: use `YYYY-MM-DD` so articles sort correctly
- `dateLabel`: human-readable date shown on the article
- `excerpt`: homepage/search summary
- `readTime`: e.g. `8 min read`
- `doodle`: short text shown in the comic card illustration area
- `heroImage`: image from `public/`, written as `/filename.png`
- `heroAlt`: accessible description of the hero image

## Important

Normal publishing should not require changes to:

- `app/page.tsx`
- `app/articles/[slug]/page.tsx`
- React components

Only edit those files when changing the website itself, not when publishing an ordinary article.
