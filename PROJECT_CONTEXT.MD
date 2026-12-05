Goal:

Personal brand site for Raghav Arora as a Product Manager for AI products.
Content rules live in SOURCE_OF_TRUTH.md. That file wins over every other doc in this repo
(COMPONENT_SYSTEM, CONTENT_SYSTEM, WIREFRAMES and IMPLEMENTATION_PLAN describe the older
TPM version of the site and are kept only for history).

Audience: founders, hiring managers and recruiters for APM / PM / AI PM roles.

Page order (Dec 2026 revamp):
1. Hero: "I build AI products that give people their time back."
2. Proof strip: approved numbers + skills marquee
3. Coach AI case study (lead story): result bars, propose/preview/apply demo, 4 steps
4. Journey: Sales Engineer Intern → Product Ops Associate → Product Manager
5. Builds: Zara (flagship), Khoj (Hinglish search demo), Commit OS + Job Hunter (minor)
6. Approach: Discover → Define → Design → Deliver → Measure, toolkit, off the clock
7. Contact

Design: warm off-white canvas, near-black ink, indigo → orange accent gradient, Inter Tight
display + Instrument Serif italic for emphasis words, JetBrains Mono for labels.
Light and dark mode (public/theme-init.js applies the theme before first paint).
Motion: framer-motion; every animation respects prefers-reduced-motion.

Portfolio Zara (the chat panel) answers only from server/publicPortfolio.ts. Keep that file in
sync with the résumé whenever content changes.

Rules:
- Never fabricate metrics or links. Mark illustrative demos as illustrative.
- Tone: crisp, human, calm confidence. No hype, no emojis.
