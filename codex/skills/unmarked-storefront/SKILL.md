---
name: unmarked-storefront
description: Evolve and quality-check the UNMARKED static storefront while preserving its visual system, responsive behaviour, and accessible core interactions. Use when changing pages, sections, product display, navigation, waitlist behaviour, HTML, CSS, or browser-side JavaScript in this repository.
---

# UNMARKED storefront

Read `docs/brand-system.md` and `docs/orchestrator.md` before changing customer-facing surfaces. The site is deliberately dependency-free: `index.html`, `styles.css`, and `script.js` are the runtime.

## Change safely

1. Keep content structure semantic and controls keyboard-operable.
2. Add catalog data in `script.js`; avoid duplicating product truth in the HTML.
3. Preserve mobile navigation, filtering, product selection, size selection, and waitlist confirmation unless the request changes them.
4. Maintain the brand palette, spare hierarchy, and responsive layout.
5. Verify at desktop and narrow-mobile widths. Check browser console output when JavaScript changes.

## Integration boundary

The waitlist currently has no backend. Before connecting a form, confirm provider, list or audience, consent wording, failure behaviour, spam protection, and privacy-policy destination. Do not collect or transmit user data speculatively.
