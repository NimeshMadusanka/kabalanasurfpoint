# Kabalana Surf Point — website

A fast, SEO-focused static site for **Kabalana surf point (The Rock)**, Ahangama, Sri Lanka. It covers a surf school, surf camp packages and an in-depth spot guide. Bookings go through WhatsApp messages that open with the package already filled in.

Built with [Astro 5](https://astro.build) and Tailwind CSS 4. It outputs plain HTML with almost no JavaScript, and scores Lighthouse 100/100/100/100 on mobile.

## Commands

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static output in dist/
npm run preview    # serve dist/
npm run check:seo  # after build: 1×h1, unique titles, descriptions, canonicals, valid JSON-LD
```

## Before going live: edit these

| What | Where |
|---|---|
| Domain (canonical, sitemap, robots, JSON-LD) | `site.config.mjs` |
| WhatsApp number, email, phone, address, map pin, opening hours, social links | `src/data/site.ts` → `site` |
| Package names, prices and inclusions (current prices are market-based placeholders) | `src/data/site.ts` → `packages` |
| FAQ answers and policy claims (group sizes, coach certification, cancellation terms, room details) | `src/data/site.ts`, `src/pages/index.astro`, `src/pages/packages.astro`, `src/pages/surf-camp.astro` |
| Photos (replace with your own shots of Kabalana; keep the file name, or add a new entry) | `src/assets/photos/`, `src/data/photos.ts` |

Search the project for `TODO` to find all placeholders.

## Photos

The site uses 14 openly licensed photos from Wikimedia Commons (CC0 / CC BY-SA 4.0). All credits are on `/credits/`.
- **📍 Local:** 6 photos are from Ahangama, Weligama and Midigama, and their captions say where they were taken.
- **Illustrative:** 8 are surf shots from other places. Their alt text and captions never claim they're Kabalana.

Your own photos of The Rock, your coaches and your guests will look more authentic and do more for SEO. To swap one in, overwrite the JPG in `src/assets/photos/`, then update its `alt`, `author`, `license` and `place` in `src/data/photos.ts`. Astro generates the optimised AVIF/WebP versions automatically.

## Structure

- `src/data/site.ts`: the single source of truth for business data, spot facts, the season calendar, packages and FAQ
- `src/data/photos.ts`: photo registry with alt text, credits and licences
- `src/data/schema.ts`: JSON-LD builders (LocalBusiness / SportsActivityLocation, TouristAttraction, Offer catalog, Service, FAQPage)
- `src/components/SEO.astro`: title, description, canonical, Open Graph and Twitter tags, geo meta, JSON-LD and breadcrumbs
- `src/pages/`: home, `kabalana-surf-guide`, `surf-lessons`, `surf-camp`, `packages`, `surf-forecast`, `contact`, `blog`, plus `robots.txt` generated at build time
- `src/content/blog/*.md`: journal posts. To add a post, add a Markdown file with `title`, `description` and `date`.

## Deploy

Any static host works. The simplest options:

- **Cloudflare Pages / Netlify:** set the build command to `npm run build` and the output directory to `dist`.

## Ranking for "Kabalana surf point": off-site steps

The code covers on-page SEO. Ranking also depends on these steps:

1. Create and verify a **Google Business Profile** with the same name, address and phone as the site, categorised as *Surf school* / *Surfing area*.
2. Add the domain to **Google Search Console** and submit `/sitemap-index.xml`.
3. Collect **Google reviews** from every guest.
4. Get listed and linked on TripAdvisor, surf-forecast.com, Surfline/Surfnerd spot pages, surfholidays.com and local Sri Lanka travel directories.
5. Publish a new journal post every month or two, such as a season report, a spot comparison or a guest story.
