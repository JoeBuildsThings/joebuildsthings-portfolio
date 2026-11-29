# joebuildsthings.vercel.app

My portfolio. Web apps for real clients, security tools, Android apps and AI agents, laid out like a builder's notebook.

**Live:** https://joebuildsthings.vercel.app

## What's inside
* **Almost no JavaScript.** HTML and CSS, plus one line that turns on tap feedback for iPhone. Fast on a cheap phone and a slow network
* **Locked down.** Strict Content Security Policy, HSTS and clickjacking protection on every response
* **Checked on every push.** CI builds the site, audits dependencies and fails on source maps or inline scripts

## Built with
Astro, hand written CSS, self hosted fonts, Vercel, GitHub Actions.

## Run it locally
```bash
npm ci
npm run dev
```

## Where to change things
| Change | File |
|---|---|
| Projects, links, FAQ, contact | `src/data/site.ts` |
| A section of the page | `src/components/` |
| Colors, fonts, spacing | `src/styles/global.css` |
| Project screenshots | `public/work/` |

## Contact
Open to remote roles and freelance work. Details on the [site](https://joebuildsthings.vercel.app/#contact) or [GitHub](https://github.com/JoeBuildsThings).
