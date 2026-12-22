# Ravi Ji 'Samdarshi' — Shri Ram Katha website

Official website of Shri Ram Katha Vachak **Ravi Ji 'Samdarshi'** and **Mere Ram Seva Sansthan**
(Mere Ram Seva Ashram, Bypass, Badaun Road, Ujhani, Budaun, U.P. 243639).

A fast, static, bilingual (Hindi at `/`, English at `/en/`) site built with [Astro](https://astro.build).
Made and managed by [upgate.in](https://upgate.in).

## What is inside

| Section | Path |
| --- | --- |
| Home: painted hero, today's chaupai, the nine days of a katha, seva projects, next programmes | `/` · `/en/` |
| About Ravi Ji, about the Sansthan and its 8 seva projects | `/ravi-ji-samdarshi/`, `/mere-ram-seva-sansthan/` |
| Book a katha (form → e-mail, with WhatsApp and call fallbacks) | `/book-katha/` |
| Katha calendar (kathas, every-Tuesday Sundar Kand, Purnima havan) | `/upcoming-kathas/` |
| Places where kathas were held (with news sources) | `/katha-list/` |
| Today's chaupai — share as a branded image | `/daily-chaupai/`, all 108 at `/katha-chaupai/` |
| Complete Shri Ramcharitmanas, doha by doha | `/ramcharitmanas/` |
| Complete Valmiki Ramayan, sarga by sarga | `/valmiki-ramayan/` |
| Hanuman Chalisa with meaning, katha glossary | `/hanuman-chalisa/`, `/glossary/` |
| Blog "Katha Sagar" (Hindi + English), RSS | `/blog/`, `/rss.xml`, `/en/rss.xml` |
| Where the paintings come from | `/chitra-sabhar/` |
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
npm run images       # regenerate icons and social cards (needs Chromium/Playwright)
npm run images -- cards   # only the social cards, after adding a blog post
```

## Before going live — settings to fill in

All in **`src/config/site.ts`** unless noted:

1. **Domain** — `mereram.org`. See "Connecting mereram.org" below.
2. **Booking e-mail** — put the address in `booking.email`. With the default provider
   `formsubmit` the first booking sends a one-time activation mail; click it once and every later
   booking arrives by e-mail. (Or use `web3forms` with a free access key.) Until an e-mail is set,
   the form sends the booking on WhatsApp to +91 94110 48839.
3. **YouTube** is connected: `social.youtube` and `social.youtubeChannelId` hold Ravi Ji's channel.
   `social.x` is still only a search link until the real profile URL is filled in.
4. **Search Console / Bing** — paste verification codes into `verification`.

## Updating content

- **Kathas** (past, upcoming, calendar): `src/data/kathas.ts`. `UPCOMING_KATHAS` is
  empty until a date is fixed. `approx: true` shows only the month and year.
- **Photos**: copy images to `public/images/gallery/` and add them at the top of `src/data/gallery.ts`.
- **Videos**: every build reads the channel's latest uploads, and `src/data/youtube.json` holds the full
  list. `npm run videos` refreshes that list from the channel; run it about once a month, because
  YouTube's feed only carries the latest 15. In the JSON, `name` gives a video a better title and
  `kind` (`bhajan`, `katha`, `prasang`, `other`) moves it to another section. A katha in a new place
  gets its own day-by-day card once its place is added to `SERIES` in `src/data/videos.ts`.
- **Paintings**: `src/data/art.ts` lists them with their sources; `src/data/post-art.ts` says which one
  goes with which article. `scripts/paintings.py` and `scripts/hero_layers.py` cut them from the
  museum files.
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
search all include the `/<repository>/` folder.

### Connecting mereram.org

1. In this repository: **Settings → Pages → Custom domain → `mereram.org` → Save**. Do this before
   touching the DNS, so that nobody else can claim the name on GitHub.
2. The domain's DNS is at **GoDaddy** (My Products → mereram.org → DNS). In December 2026 `@` still
   pointed at GoDaddy's own page (`15.197.148.33`, `3.33.130.190`). Remove those two (and any domain
   forwarding), then add:

   | Type | Name | Value |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | CNAME | `www` | `upgate-in.github.io` (replaces the present `www` record) |

   Then tick **Enforce HTTPS** in Settings → Pages; the certificate can take up to a day.
3. Run **Actions → Deploy to GitHub Pages → Run workflow** once. Every link, canonical URL and the
   sitemap then use `https://mereram.org` on their own.
4. In Google Search Console add the domain and submit `https://mereram.org/sitemap-index.xml`.

### Any other static host

Netlify, Vercel, Cloudflare Pages and others work too: build command `npm run build`, output
folder `dist`, environment variable `SITE_URL=https://your-domain` (add `BASE_PATH=/folder`
only if the site lives in a sub-folder).

### Checks

- `npm run check:links` — after a build, checks that every internal link, image and
  stylesheet in `dist/` exists (run it with the same `BASE_PATH` as the build).
- `npm run check:blog` — checks that every post exists in both languages and that every
  quoted chaupai matches the Manas text.

## Paintings

The Ramayana paintings are from the Freer Ramayana (1597–1605) and Pahari folios in the National
Museum of Asian Art, Smithsonian, released under CC0 (no permission or fee needed). The Ram Darbar
print was supplied by the Sansthan. `/chitra-sabhar/` lists each one with its source.

This is a family site for a katha, so only details with fully dressed figures, or with animals, trees
and buildings, are cut from the paintings. Look at every new crop at full size before adding it.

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
