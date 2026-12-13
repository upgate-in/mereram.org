# Ravi Ji 'Samdarshi' — Shri Ram Katha website

Official website of Shri Ram Katha Vachak **Ravi Ji 'Samdarshi'** and **Mere Ram Seva Sansthan**
(Mere Ram Seva Ashram, Bypass, Badaun Road, Ujhani, Budaun, U.P. 243639).

A fast, static, bilingual (Hindi at `/`, English at `/en/`) site built with [Astro](https://astro.build).
Made and managed by [upgate.in](https://upgate.in).

## What is inside

| Section | Path |
| --- | --- |
| Home with booking pop-up, hero slider, today's chaupai, seva projects, upcoming programmes | `/` · `/en/` |
| About Ravi Ji, about the Sansthan and its 8 seva projects | `/ravi-ji-samdarshi/`, `/mere-ram-seva-sansthan/` |
| Book a katha (form → e-mail, with WhatsApp and call fallbacks) | `/book-katha/` |
| Katha calendar (kathas, every-Tuesday Sundar Kand, Purnima havan) | `/upcoming-kathas/` |
| Places where kathas were held (with news sources) | `/katha-list/` |
| Today's chaupai — share as a branded image | `/daily-chaupai/`, all 108 at `/katha-chaupai/` |
| Complete Shri Ramcharitmanas, doha by doha | `/ramcharitmanas/` |
| Complete Valmiki Ramayan, sarga by sarga | `/valmiki-ramayan/` |
| Hanuman Chalisa with meaning, katha glossary | `/hanuman-chalisa/`, `/glossary/` |
| Blog "Katha Sagar" (Hindi + English), RSS | `/blog/`, `/rss.xml`, `/en/rss.xml` |
| Photo gallery, videos, contact, privacy, search | `/gallery/`, `/videos/`, `/contact/`, `/privacy-policy/`, `/search/` |

SEO: canonical URLs, `hreflang` pairs, Open Graph/Twitter cards (custom images per section),
JSON-LD (Organization, Person, WebSite + SearchAction, BreadcrumbList, FAQPage, Event, Book/Chapter,
BlogPosting, DefinedTermSet), XML sitemap, robots.txt and RSS.

## Commands

```bash
npm install
npm run dev          # local preview at http://localhost:4321
npm run build        # production build into dist/ + search index (Pagefind)
npm run preview      # serve the built site
npm run check:blog   # check blog posts (both languages, length, quoted verses)
npm run check:links  # after a build: every internal link, image and stylesheet exists
npm run images       # regenerate images, icons and social cards (needs Chromium/Playwright)
```

## Before going live — settings to fill in

All in **`src/config/site.ts`** unless noted:

1. **Domain** — set the `SITE_URL` environment variable on the host (or edit `astro.config.mjs`).
   It is currently a placeholder (`https://www.ravijisamdarshi.com`).
2. **Booking e-mail** — put the address in `booking.email`. With the default provider
   `formsubmit` the first booking sends a one-time activation mail; click it once and every later
   booking arrives by e-mail. (Or use `web3forms` with a free access key.) Until an e-mail is set,
   the form sends the booking on WhatsApp to +91 94110 48839.
3. **YouTube and X links** — `social.youtube` and `social.x` currently open a search for
   "मेरे राम समदर्शी"; replace them with the real channel/profile URLs.
4. **Search Console / Bing** — paste verification codes into `verification`.

## Updating content

- **Kathas** (past, upcoming, calendar): `src/data/kathas.ts`. Entries marked `placeholder: true`
  are samples — replace them with real programmes. `approx: true` shows the date as approximate.
- **Photos**: copy images to `public/images/gallery/` and add them at the top of `src/data/gallery.ts`.
- **Videos**: add YouTube ids to `src/data/videos.ts`.
- **Blog posts**: `src/content/blog/hi/<slug>.md` and `src/content/blog/en/<slug>.md` with the same
  `slug` (see an existing post for the front-matter fields). Run `npm run check:blog`.
- **Daily chaupais**: edit `scripts/chaupai_source.py`, then `python3 -I scripts/build_chaupais.py`.

## Deploying

### GitHub Pages (set up in this repository)

`.github/workflows/deploy.yml` builds the site and publishes it on every push to `main`.
One-time setup on GitHub:

1. **Settings → Pages → Build and deployment → Source: GitHub Actions.** The other option,
   "Deploy from a branch", runs Jekyll, which cannot build this site and fails with
   "Invalid YAML front matter".
2. **Settings → General → Default branch: `main`.** GitHub Pages only accepts deployments
   from the branches its `github-pages` environment allows, normally the default branch.

The site is then at `https://<account>.github.io/<repository>/`. The workflow passes that
address to the build (`SITE_URL` and `BASE_PATH`), so links, canonical URLs, the sitemap and
search all include the `/<repository>/` folder. To use your own domain, add it under
Settings → Pages → Custom domain and point the DNS at GitHub; the next deployment switches
every URL to the new domain on its own.

### Any other static host

Netlify, Vercel, Cloudflare Pages and others work too: build command `npm run build`, output
folder `dist`, environment variable `SITE_URL=https://your-domain` (add `BASE_PATH=/folder`
only if the site lives in a sub-folder).

### Checks

- `npm run check:links` — after a build, checks that every internal link, image and
  stylesheet in `dist/` exists (run it with the same `BASE_PATH` as the build).
- `npm run check:blog` — checks that every post exists in both languages and that every
  quoted chaupai matches the Manas text.

## Text sources and licences

- **Shri Ramcharitmanas** base text: Gita Press recension as transcribed by the IIT Kanpur
  Ramcharitmanas project, via [bhavykhatri/DharmicData](https://github.com/bhavykhatri/DharmicData)
  (Open Database Licence, ODbL). The derived data in `src/data/manas/` is shared under the same licence.
- **Explanations** (English translation, IAST, word meanings, reflections, commentary notes) for the
  Manas and the **Valmiki Ramayan** text: modhare88 study libraries (MIT licence).
- The commentary notes are AI-assisted summaries written in the spirit of the named traditions
  (Gita Press ṭīkā, Mānas Pīyūṣa, Govindarāja, Kataka …), not quotations from those books; every
  reader page says so.
- Daily-chaupai meanings, the Hanuman Chalisa meanings, glossary and blog articles were written for
  this site.

Data scripts (run with `python3 -I`): `scripts/extract_modhare.py`, `scripts/build_manas.py`,
`scripts/build_valmiki.py`, `scripts/build_chaupais.py`.
