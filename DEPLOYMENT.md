# GitHub Pages

This site uses Next.js static export. Keep `output: "export"` in
`next.config.ts`. GitHub Pages serves the generated `out/` directory at
https://whenschrodingermeetsada.github.io/.

## Current deployment

Repository: `whenschrodingermeetsada/whenschrodingermeetsada.github.io`.
The workflow in `.github/workflows/deploy.yml` builds and deploys the site on
pushes to `main`, or when manually started from GitHub Actions.
In repository **Settings → Pages**, use **GitHub Actions** as the build source.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Uploaded output directory | `out` |
| Node.js | `22`, set by `.node-version` |

The workflow uses GitHub's deployment token and Pages permissions; no custom
application secrets, database, or server runtime are needed. This is a user site
served at the domain root, so the current configuration needs no repository
subpath in `basePath`.

## Publish an article

1. Add or edit a Markdown file in `content/articles/`.
2. Run `npm ci` and `npm run build` locally.
3. Commit and push the change to `main`.
4. GitHub Actions builds the site and publishes the updated static output to Pages.

Articles automatically appear in Latest Notes. Do not edit `app/page.tsx` for
normal publishing. Every `.md` file in the article directory is currently
published, so keep unfinished drafts outside that directory.

## Verify a deployment

- Open the homepage and check images and navigation.
- Open `/articles/why-job-hunting-feels-like-a-full-time-job/` directly.
- Refresh the article URL to verify direct navigation.
- Open a nonexistent URL and confirm the 404 page.
- Check the site at mobile and desktop widths.
- Open `/about/`, `/contact/`, and `/privacy-policy/` directly and verify the
  links in the header and footer.

## Contact details and advertising

The public email is configured in `data/contact.ts` and reused by the Contact
page, Privacy Policy, and story submission button. Activate the mailbox before
publishing these contact details.

The site currently loads no AdSense or analytics scripts. Before enabling ads,
update the Privacy Policy to reflect the actual providers and configure any
required consent controls. Adding these pages alone does not guarantee AdSense
approval.

Commit source files and `package-lock.json`. Do not commit `node_modules/`,
`.next/`, `out/`, environment files, or local build caches.
