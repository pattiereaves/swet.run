# SWET Marketing Site Design

## Goal

A mobile-first, flat-file marketing site for Southwest Endurance Training. Local development only; no deploy setup. Content is edited directly in HTML.

## Files

```
index.html      all content, one page
styles.css      all styling; colors and fonts as CSS variables at top
main.js         loads the YouTube player on tap (mobile poster)
images/         logo, poster, photos
```

No build step, no dependencies. Preview with `npx serve` or by opening `index.html`.

## Tagline

"Coach-led running groups and training in the Tucson, Oro Valley and Marana areas."

Power-walking is dropped from all copy.

## Sections

1. **Hero** - logo, club name, tagline, YouTube video, two buttons: 10K / Half Marathon and 5K Running Start.
2. **Programs** - two cards, each with a short description and a Sign Up button.
   - 10K / Half Marathon: https://swendurancetraining.redpodium.com/2027-azdc
   - 5K Running Start: https://swendurancetraining.redpodium.com/2027-azdc-running-start-5k
3. **About** - short paragraph on the club and coaching approach (placeholder copy until supplied).
4. **Contact / footer** - contact placeholder, repeat of sign-up links.

## Video

Source: https://youtu.be/EqyTXD6lGbE (video id `EqyTXD6lGbE`), from the current site's header.

- Wide screens: privacy-enhanced embed (`youtube-nocookie.com`) as muted, looping, inline background behind hero text. Params: `autoplay=1&mute=1&loop=1&playlist=EqyTXD6lGbE&playsinline=1&controls=0`.
- Phones: static poster (YouTube thumbnail saved to `images/`) with a play button. Tapping loads the real player via `main.js`. Avoids blocked autoplay and wasted cellular data.

## Mobile first

- CSS written for a 360px viewport; `min-width` media queries add tablet and desktop layout.
- Buttons full-width and thumb-sized on phones.
- Program cards stack on phones, sit side by side on desktop.
- Nothing wider than the viewport; no horizontal scroll.

## Visual direction

Bold athletic typography, southwest desert palette (terracotta, sand, deep sky blue), plain CSS grid, no framework. Built with the `frontend-design` skill to avoid a generic template look.

## Assets

- Logo downloaded from the current site (`swet-new-logo.png`) into `images/`.
- Colors, About copy, program descriptions, and contact details are placeholders until supplied.

## Conventions

- No code comments, docstrings, or READMEs unless requested.
- Descriptive section IDs and class names.

## Verification

- Serve locally and screenshot with Playwright at 360px, 768px, and 1280px.
- Confirm no horizontal overflow at 360px.
- Confirm both sign-up links point at the URLs above.
- Confirm video behavior: autoplay background on desktop, poster plus tap-to-play on mobile.
