# GitHub and Cloudflare Pages

This site uses Next.js static export. Keep `output: "export"` in
`next.config.ts`. Cloudflare serves the generated `out/` directory.

## Cloudflare Pages settings

Connect the GitHub repository through **Workers & Pages → Create application →
Pages → Import an existing Git repository**.

| Setting | Value |
| --- | --- |
| Framework preset | Next.js (Static HTML Export) |
| Production branch | `main` |
| Root directory | Repository root (leave blank) |
| Build command | `npm run build` |
| Build output directory | `out` |
| Node.js | `22`, set by `.node-version` |

The current site needs no application secrets, API tokens, database, Workers
adapter, or server runtime. Allow Cloudflare's GitHub integration access to this
repository when connecting it. Use the generated `pages.dev` address for the
first deployment; a custom domain can be connected afterward.

## Publish an article

1. Add or edit a Markdown file in `content/articles/`.
2. Run `npm ci` and `npm run build` locally.
3. Commit and push the change to `main`.
4. Cloudflare builds the site and publishes the updated static output.

Articles automatically appear in Latest Notes. Do not edit `app/page.tsx` for
normal publishing. Every `.md` file in the article directory is currently
published, so keep unfinished drafts outside that directory.

## Verify a deployment

- Open the homepage and check images and navigation.
- Open `/articles/why-job-hunting-feels-like-a-full-time-job/` directly.
- Refresh the article URL to verify direct navigation.
- Open a nonexistent URL and confirm the 404 page.
- Check the site at mobile and desktop widths.

Commit source files and `package-lock.json`. Do not commit `node_modules/`,
`.next/`, `out/`, environment files, or local build caches.
