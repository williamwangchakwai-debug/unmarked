# UNMARKED project operating guide

Treat this repository as the source of truth for the launch storefront. Keep the brand restrained: premium, direct, quiet, and never trend-chasing.

## Route work deliberately

1. Start from `docs/orchestrator.md` to identify the workstream and its required inputs.
2. Use the matching project skill in `codex/skills/` when the request is about brand, a product drop, or storefront work.
3. Read `docs/brand-system.md` before changing customer-facing copy, design, product data, prices, or market positioning.
4. Keep `script.js` as the current product-data source. Do not invent stock, product photography, materials, launch dates, fulfilment promises, or legal policies.
5. Verify the affected user flow after each change. Preserve the mobile experience and basic keyboard access.

## Current boundaries

- This is a static launch site, not yet a transaction system.
- The waitlist currently confirms locally; it does not persist or send data anywhere.
- Prices are presentation data only until a commerce backend and owner-approved pricing source exist.
- Assets in `assets/` are brand-owned visual references. Do not replace them without direction.

## Definition of done

Complete an implementation only when its source of truth is updated, the primary interaction still works, content follows the brand system, and any unresolved owner decision is explicitly recorded in `docs/orchestrator.md`.
