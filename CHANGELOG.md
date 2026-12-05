# Changelog

## 2026-12-05 · PM revamp
- Repositioned from Technical Project Manager to Product Manager (AI products), aligned with the APM résumé v3 and LinkedIn.
- New sections: Coach AI case study, Journey timeline, Builds (Zara, Khoj), Approach.
- New design system: warm canvas, indigo→orange accent, Inter Tight + Instrument Serif, refreshed dark mode.
- New motion: word-by-word hero, scroll progress bar, sliding nav pill, count-ups, animated time bars, propose/preview/apply demo, Hinglish search typing demo, scroll-filled timeline, card spotlight.
- Résumé now served from the site (public/raghav-arora-resume.pdf).
- Restored package.json, vite.config.ts, .gitignore, Hero.tsx and Navbar.tsx, which had been emptied on disk.
- Fixed a light-mode flash for dark-mode visitors.
- Portfolio Zara knowledge base updated to the new résumé.

## 2026-12-05 · v2: positioning + interactivity
- "Sold it, ran it, shipped it" framing; enterprise clients strip (Roundglass Sports Academy, RebootGut).
- Coach AI demo is now a hands-on playground: pick a request, approve each AI draft.
- New Platform section: tap through 12 WellnessZ product areas (sourced from wellnessz.in), links to the Academy.
- New Fit check: hiring managers pick a need and get matching proof.

## 2026-12-05 · v3: enterprise builds
- New Enterprise section: RebootGut platform and an anonymised sports-academy athlete platform (scope only, no commercial terms).

## 2026-12-05 · v4: real visuals
- Coach AI is now a scroll story: real WellnessZ product screens swap in a sticky browser frame as you read each step.
- Platform rebuilt: 12 product areas with auto-cycling real screenshots. ("Led" badges removed at Raghav's request.)
- Logo wall of coaching brands on the platform (from wellnessz.in); RebootGut logo and a short company line in Enterprise.
- Approach is now an interactive feedback loop (Discover, Define, Design, Deliver, Measure) with a meal-planning example.
- Résumé replaced with the latest Desktop version (adds Stitch).
- Images are hotlinked from wellnessz.in and Firebase; CSP img-src updated in netlify.toml.

## 2026-12-05 · v5: real panel screenshots
- 12 real screenshots from the WellnessZ coach panel (demo account) now live in public/screens/ as WebP, about 900 KB in total.
- Coach AI scroll story uses them for all four steps; the Platform carousels lead with them (Control panel now has real screens).
- Brand logos and a few marketing visuals still load from wellnessz.in.
