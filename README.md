# Medwell Clinic

A local, multilingual Next.js website prototype for **Modern Thai Healing Luxury** in Phuket. Thai is the default; English and Arabic have dedicated routes, translated metadata and Arabic RTL layouts.

## Run locally

Node.js 22 LTS or newer is recommended (built and tested with Node 26.13.0 and npm 12.2.1).

```powershell
npm ci
npm run dev
```

Open http://127.0.0.1:3000. The root redirects to `/th`; `/en` and `/ar` are available directly. The server binds to loopback by default.

Production preview:

```powershell
npm run build
npm run start
```

## Checks

```powershell
npm test
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright starts a production preview automatically if port 3000 is free. Always build after editing source before running those browser tests. `npm run typecheck` can be run after the first build to include Next-generated route types. Browser reports are written to `playwright-report/`; retained visual evidence is in `docs/qa/`.

## Stack

Next.js 16.4.6 App Router, React 19.3.1, TypeScript 6.0.3, Tailwind CSS 4.3.5, Motion 14.14.0, next-intl 4.16.2, and Lucide. `package-lock.json` records the tested installation. Fonts are self-hosted through Fontsource and `next/font/local`, with no Google Fonts requests at runtime.

## Structure

- `src/app/[locale]/`: localized pages, layouts, not-found UI and treatment detail routes.
- `src/components/`: reusable brand, navigation, editorial imagery, gallery, motion, inquiry and page compositions.
- `src/content/clinic.ts`: clinic facts, contact channels, catalogue, specialist profiles, review permissions, feature flags and assets.
- `src/messages/{th,en,ar}.json`: all translated interface and editorial copy.
- `src/i18n/`: next-intl routing, navigation and request configuration.
- `src/lib/`: publication filtering, locale paths, inquiry validation and SEO.
- `public/images/clinic/`: optimized clinic photos and map. The originals are in `assets/รูป/`.
- `tests/`: content, translation, form and browser checks.

## Content and publication

For the password-protected local client review, use `npm run preview:client` and follow [CLIENT_REVIEW.md](CLIENT_REVIEW.md).

The local preview uses `noindex, nofollow` and `robots.txt: Disallow: /`. Visitors can contact the clinic directly via its supplied Facebook page, phone number and email.

Treatments and specialists require both `verified: true` and `complete: true`. Pending treatments are hidden from lists, sitemap, metadata and direct URLs. This means `/en/treatments/physiotherapy` deliberately returns 404 until the owner supplies and approves its content. The working detail template is at `src/app/[locale]/treatments/[slug]/page.tsx`. Reviews additionally require explicit publication permission and the testimonial feature flag. Contact channels require a verified HTTPS or telephone URL. Official logo replacement uses `clinic.logo = {src, width, height}`.

The inquiry form is a **local draft/review flow**. It validates a name, contact method, optional date and draft acknowledgement; nothing is transmitted or persisted. Fields are disabled until JavaScript can handle the form safely. There is no medical-history field. Editing, clearing, reloading or leaving behave as explained on the privacy page. Integrating a real submission service is future work after the clinic supplies an approved destination, retention policy and privacy requirements.

Before any approved launch:

1. Complete [CONTENT_REQUIREMENTS.md](CONTENT_REQUIREMENTS.md), including official imagery and professional review of all translations.
2. Replace the provisional wordmark when an approved logo file is available and review the selected photographs.
3. Implement and test server-side delivery if the clinic wants to offer an online inquiry service.
4. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain and obtain owner approval of design, content and privacy notices.
5. Set `SITE_PUBLISHED=true` only when publication is approved. This enables indexing and minimal Organization structured data using only the supplied brand/city facts.
6. Rerun checks and performance/accessibility audits on the actual hosting environment.

## Adding a language or CMS

Add the locale to `src/lib/content.ts` (routing and path switching consume this shared list), add a matching message file, localized content fields, native language label and appropriate font/direction mapping. Keep translation parity tests. Chinese and Russian can use the same routing/content approach without a framework change.

For a future CMS, replace the configuration read functions with server-side CMS loaders while retaining the verified/complete/permission checks. Ensure review gates and localized completeness are enforced on the server, rather than trusting a public preview switch.

See [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md), [CONTENT_REQUIREMENTS.md](CONTENT_REQUIREMENTS.md), [docs/ASSET_PROVENANCE.md](docs/ASSET_PROVENANCE.md) and [docs/TESTING_SUMMARY.md](docs/TESTING_SUMMARY.md).
