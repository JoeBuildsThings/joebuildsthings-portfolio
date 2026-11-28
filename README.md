# JoeBuildsThings Portfolio

Personal portfolio for Adebiyi Joseph Ayomide, software developer in Nigeria. A builder's notebook: ruled paper, a pixel name, taped printouts of real product screens.

Live site: https://joebuildsthings.vercel.app

## Stack
* Astro, static output, zero client JavaScript
* Plain scoped CSS with design tokens, see `DESIGN.md`
* Self hosted fonts: Schibsted Grotesk, Gochi Hand, IBM Plex Mono
* Vercel hosting with a strict CSP and security headers in `vercel.json`
* GitHub Actions: build, dependency audit, CSP guard and a design slop check

## Run it
```bash
npm ci
npm run dev
```

## Where things live
| Path | What |
|---|---|
| `src/data/site.ts` | Every fact on the page: projects, links, FAQ |
| `src/components/` | Nav, Hero, PixelName, About, Work, Faq, Contact |
| `src/styles/global.css` | Tokens and shared pieces |
| `public/work/` | Project screenshots |
| `PRODUCT.md` | Who the site is for and what it must prove |
| `DESIGN.md` | Reference teardown, direction, tokens, waivers |

## Design skills
The agent skills this site was built with are pinned in `scripts/install-skills.sh`:
```bash
bash scripts/install-skills.sh
```
