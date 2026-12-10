# Phase 6 Digital Visibility Implementation

## Confirmed existing functionality

- Production indexing is gated by `VERCEL_ENV=production`, `VITE_ALLOW_INDEXING=true` and a valid `VITE_SITE_URL`; preview and local builds remain `noindex`.
- Canonical URLs and sitemap entries use `https://www.skylink.ng` when production indexing is enabled.
- The sitemap generator includes published, prerendered, indexable routes only. `/terms`, `/privacy`, redirects, unpublished records and duplicate paths remain excluded.
- Prerendered pages include title, description, robots, Open Graph, X/Twitter and JSON-LD in initial HTML.
- Homepage, service, product and article records already provide approved image paths. Location records also provide images.

## Changes made

Location pages previously omitted their configured image from the SEO page registry. `src/seo/pageRegistry.ts` now maps `place.imageSrc` to `ogImagePath`, so Lagos, Abuja, Port Harcourt and other location pages receive absolute `og:image` URLs in prerendered production HTML.

## Bing Webmaster Tools

No Bing verification token or authenticated account state is stored in this repository. Owner steps: open the owner-controlled Bing Webmaster Tools account, add `https://www.skylink.ng`, choose XML file, meta tag or DNS verification, complete verification at the deployment/DNS layer, then submit `https://www.skylink.ng/sitemap.xml`. Do not commit private tokens or claim completion without account evidence.

## Google Business Profile

GBP account state is external and is not treated as missing because Cursor cannot access it. Before editing the profile, confirm the public business name, approved phone/email, service-area wording, website URL and any verified profile URL match the website. Do not create a duplicate profile or publish an unverified address.

## Social profiles

Only confirmed official profiles should be published. No new Facebook, LinkedIn, X or other profile URLs were added in this phase. The approved social profile inputs remain owner-controlled.

## Validation

- Production SEO generation completed with 160 prerendered routes and 158 indexable sitemap URLs.
- Production `robots.txt` referenced `https://www.skylink.ng/sitemap.xml`.
- Lagos production HTML contained an absolute canonical URL and now includes its configured OG image.
- TypeScript and focused SEO/location tests should be run after this registry change; no deployment was performed.
