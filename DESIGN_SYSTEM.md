# Medwell design system

## Creative direction

Modern Thai Healing Luxury: warm architectural photography, editorial pacing, a quiet olive and ivory palette, generous margins and human, restrained copy. The first screen establishes an atmosphere; supporting pages provide clarity. Treatment claims and decorative service cards are avoided while clinic content is unverified.

Research references: [Remedy Place](https://www.remedyplace.com/), [The NOW Massage](https://www.thenowmassage.com/), [RAKxa Wellness](https://rakxawellness.com/). Their treatment presentation, wellness storytelling and navigation informed the brief interpretation. No reference imagery, branding, layouts or code was reused.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| Ivory | `#F7F4ED` | Main surface and light text |
| Paper | `#EEEBE3` | Form and reflective content surfaces |
| Champagne | `#C5A572` | Fine accents, decoration |
| Warm beige | `#D8CABB` | Image fallback and hover fill |
| Deep olive | `#41483E` | Primary dark areas and controls |
| Dark olive | `#343D33` | Final invitation section |
| Charcoal | `#202320` | Primary text |
| Muted text | `#64675D` | Secondary body copy |
| Rule | `#D5D4C8` | Dividers |

Gold is decorative; small text uses darker colors for legibility. Body text is normally 16px; supplementary captions and metadata are smaller. Focus rings use a visible dark gold with an offset, with light surfaces available behind primary controls.

## Typography

- English display: Cormorant Garamond, regular with restrained italic accents.
- English body: Manrope, variable 200–800; typical body 400, UI 500.
- Thai: Noto Sans Thai, real Thai glyph coverage and generous line height.
- Arabic: Noto Sans Arabic, real Arabic shaping and no letter spacing; intentional RTL document direction.
- Fonts are served locally with `font-display: swap`. Font licences remain in each installed Fontsource package.

Desktop English display sizes range from 70–108px in the hero, 44–70px in sections. Thai and Arabic use smaller optical sizes and increased line height. Mobile headings scale without forcing fixed-width text. Brand lettering stays Latin with `dir=ltr`.

## Layout and rhythm

Main container: 1600px maximum. Gutters: `clamp(24px, 5.4vw, 96px)`. Section spacing: `clamp(80px, 9vw, 145px)`. Editorial splits use asymmetrical gaps and a staggered second feature. The gallery uses a restrained three-image composition and native modal viewing. No scroll hijacking, carousel autoplay, loading screen or tracking banner is present.

Responsive boundaries: 1200, 1000, 760 and 480px. The full mobile menu appears at 1000px and below. The header language control remains visible at laptop widths; mobile language controls are inside the menu and footer. Logical inline properties support RTL. Gallery keyboard controls and chevrons follow Arabic reading direction.

## Components

- `BrandMark` and `Logo`: provisional leaf emblem and wordmark; official logo slot is configurable.
- `Header` / `Footer`: shared locale-aware navigation and contact configuration.
- `PageIntro`, `ClinicImage`, `BookingCTA`: reusable sections and photographs.
- `Reveal`: restrained Motion translation, with content visible without animation.
- `Gallery`: five clinic photos in a scrollable row with a native dialog, keyboard navigation and focus restoration.
- `InquiryForm`: local validation, visible errors, review/edit/clear and no network delivery.

## Motion and accessibility

Primary durations: 300–350ms for UI transitions, 800ms for a subtle section entrance, 1.8s for a one-time hero scale. Reduced motion disables decorative transitions. Keyboard focus is visible, a skip link reaches the main region, modal dialogs provide native focus containment, and form errors reference their inputs. Main text remains visible even if animation or JavaScript is unavailable.

## Asset replacement

The site uses photos and an illustrated location map supplied by the clinic. Add replacements through `clinic.assets` and update their captions and alt text in all three languages.
