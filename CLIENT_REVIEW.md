# Medwell Clinic V4 · Client review

## Design concept

The approved V3 design brings visitors into the actual reception through a full-screen photograph. Ivory, deep olive and champagne carry through the experience. The type, spacing and use of photography give the site a calm editorial rhythm. V4 keeps that direction and prepares it for a review of the content and visit experience.

## What to review

- **Homepage:** Is the first impression right for the clinic? Review the desktop and mobile framing, headline and appointment action.
- **Story and Experience:** Check the clinic voice, photo selection and description of a visit. The three values should read in order on a phone with each heading above its description.
- **Treatments and Specialists:** The layouts and approval controls are ready. Current pages invite visitors to contact the clinic while detailed services and profiles are awaiting review.
- **Contact:** The supplied Facebook page, phone and email are the primary actions. Check the visit address, map search and how a visitor moves from asking a question to contacting staff. The form prepares a draft in browser memory. It has no submission or reservation function.
- **Languages:** All seven pages are available in Thai, English and Arabic. The Arabic interface reads right to left, with phone and email values kept left to right.

## Local review access

Run `npm run preview:client`, then open [Thai](http://127.0.0.1:3300/th), [English](http://127.0.0.1:3300/en) or [Arabic](http://127.0.0.1:3300/ar) in a browser. Sign in as **medwell** using the value of `CLIENT_REVIEW_PASSWORD` from `%LOCALAPPDATA%\Medwell Clinic\client-review.env` on Windows. The launcher creates a random password on first use and keeps it outside the project folder. The reviewer can open the URL in the system browser if the embedded browser does not display the sign-in prompt.

The review server binds to this computer only. The password gate covers pages and file downloads. Responses request no indexing and no caching of review content, robots rules block crawling, and the sitemap contains no page URLs. The review build uses a separate output directory. To arrange a review from another device, first agree on the audience and use an approved HTTPS staging service with managed access. Loopback HTTP is for review on this computer.

## Decisions for the clinic

| Decision | What the clinic needs to supply or confirm |
| --- | --- |
| Official gold logo | Approved SVG or transparent PNG and versions for light and dark backgrounds. The preview uses the existing provisional wordmark. |
| Photos and their permitted use | Review the selected reception, consultation and care images. Confirm copyright, photographer credit and documented authorization for each identifiable person and intended use, including any external sharing or public launch. Clearance is still pending. |
| Service catalogue | Confirm service names, reviewed descriptions, suitable imagery and which services may be shown. Approve Thai, English and Arabic text. |
| Practitioner profiles | Confirm display names, roles, qualifications, credentials, specialties and approved portraits. |
| Contact and visit details | Confirm hours, exact map pin, arrival instructions and the preferred contact channel. The preview links to the supplied address search and contact details. |
| Appointment workflow | Choose direct contact or an approved scheduler. A future on-site submission requires an approved backend and data-handling process. |
| Launch and final copy | Approve the final domain, audience, translations, privacy notice and publication date. |

The [content requirements](CONTENT_REQUIREMENTS.md) contain the full checklist. The [V3 handoff](docs/MEDWELL-V3-HANDOFF.md) documents the photo registry, images and existing responsive design.

## Verification

- The client-review production build, TypeScript check and lint with zero warnings passed. The unit suite passed **14 tests**, and the authenticated Chromium suite passed **28 tests**.
- The browser checks cover all 21 localized pages, navigation, language switching, Arabic direction, keyboard access, gallery interaction, the inquiry draft and reduced motion. Across 147 page-and-width checks, the review recorded no horizontal overflow, broken visible images or console errors.
- Unauthorized requests received HTTP 401 for pages, stylesheet and photo downloads, the image endpoint, robots and sitemap. The signed-in preview rendered the reception image and returned noindex metadata, crawler-blocking rules, no-store headers on HTML and the photo, and an empty sitemap.
- An 18-view comparison of V3 and V4 matched measured positions, dimensions, font sizes, leading, text colors and image focal positions on Home, Story and Contact at 390 and 1440 px in all three languages. A visual check of the Thai hero covered both sizes.
- External destination content and the exact Google Maps pin still need clinic confirmation. Contact tests checked the supplied link targets. Browser coverage used Chromium, and native-device Safari and Android verification remains pending.
