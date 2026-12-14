# TBSL Media — The Beautiful Side of Life

*There's a beautiful side to that situation. Find it.*

Built with [Astro](https://astro.build). Pages are generated as plain HTML at build time; there is no server or database.

## Running it

```sh
npm install
npm run dev       # http://localhost:4321, reloads as you edit
npm run build     # builds the site into dist/
npm run preview   # serves dist/ to check a build
```

## Writing a post

Add a Markdown file to `src/content/posts/`. Every post is published under `/blog/`, named after its file: `ten-minutes-on-the-doorstep.md` becomes `/blog/ten-minutes-on-the-doorstep/`. All posts are listed at `/blog/`.

```md
---
title: Ten Minutes on the Doorstep
description: One or two sentences, shown on cards and when the link is shared.
date: 2026-12-09
category: the-beautiful-side     # exactly one: the-beautiful-side | life-unfiltered | editorial
tags: [little-joys, wellbeing]   # optional, see TAGS in src/data/site.ts
cover: ./images/doorstep.jpg     # optional, path relative to this file
coverAlt: Morning light on a front step
featured: true                   # optional: lead story on the homepage
draft: true                      # optional: only visible in `npm run dev`
author: TBSL Media               # optional
---

The post itself, in Markdown. `> quote` becomes a large pull quote.
```

If a field is missing or misspelt, the build stops and says which file and field is wrong. Posts without a cover get an illustrated placeholder.

Each category and tag has its own filtered list at `/blog/tag/<name>/`, such as `/blog/tag/editorial/` or `/blog/tag/family-life/`.

## Where things are

| | |
|---|---|
| `src/data/site.ts` | Site name, email, navigation, blog categories and tags |
| `src/content/posts/` | Blog posts |
| `src/pages/` | Pages: home, `blog/` (list, posts, `tag/` filters), RSS |
| `src/components/` | Hero, nav, footer, post cards, newsletter |
| `src/styles/global.css` | Colours, type and shared styles |
| `public/` | Files served as-is (favicon, share image, CNAME) |

## Publishing

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. In the repository's **Settings → Pages**, **Source** must be set to **GitHub Actions**.

## Before launch
- Replace the placeholder email `hello@tbslmedia.com` in `src/data/site.ts`.
- Swap the newsletter `mailto:` button (`src/components/Newsletter.astro`) for a real sign-up form.
- Replace the sample posts with real writing, and the stock photos (see CREDITS.md) with your own photography and video where you can.
