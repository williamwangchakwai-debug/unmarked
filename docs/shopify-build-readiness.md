# Shopify Build Readiness

This file digests `UNMARKED_Codex_Knowledge_Pack.zip` into the current repository operating context.

## Locked Direction

- Commerce platform: Shopify.
- Connected store: `i0ztx1-an.myshopify.com`.
- Initial architecture: Shopify theme, not headless.
- Functional starting point: Dawn, treated as infrastructure rather than visual direction.
- Theme workflow: development -> staging -> production.
- Production safety: never edit the live production theme directly.
- Product safety: create Shopify products as draft only until owner approval.

## Store Theme Inventory

Checked with Shopify CLI on 8 August 2026:

| Theme | Role | ID |
| --- | --- | --- |
| Horizon | Live | `199636451409` |
| Fabric | Unpublished | `199636615249` |

`Horizon` is the live production theme and must not be edited directly. `Fabric` is available as an unpublished theme, but the current build brief still recommends creating the UN/MARKED prototype from a controlled theme codebase rather than modifying an unknown theme without review.

## Brand Translation For Shopify

The storefront should use the newer identity hierarchy:

- primary wordmark: `UN/MARKED`
- icon: `[      ]`, The Blank
- secondary shorthand: `U/M`
- utility shorthand: `UMKD`
- collection code: `UN/01`
- product code examples: `TEE/001`, `UW/001`
- master line: `NO LABEL REQUIRED`
- selective editorial device: `[████████]`, The Redaction

The current static prototype is useful for interaction patterns, but the Shopify build should move toward the locked `UN/MARKED` / The Blank system.

## First Shopify Prototype Scope

Build only:

1. Homepage
2. `UN/01` collection page
3. PDP for `UM-TEE-001`

Do not build Journal, Events, Membership, or complex content programs for MVP.

## Launch Navigation

Initial navigation may include:

- Home
- New Arrivals
- Shop
- Tops
- Underwear
- Bottoms
- Outerwear
- Accessories
- UN/01
- About
- Cart

Keep navigation sparse on mobile.

## Shopify Metafields

Recommended namespace:

```text
unmarked.*
```

Recommended product metafields:

```text
unmarked.product_code
unmarked.collection_code
unmarked.product_role
unmarked.silhouette
unmarked.fit
unmarked.fabric
unmarked.fabric_weight
unmarked.signature_detail
unmarked.model_size
unmarked.design_story
unmarked.creative_status
```

Use metaobjects for reusable structured modules:

- size guides
- material stories
- care modules
- editorial modules

## PDP Information Order

Product-specific content should come from Shopify data and metafields, not hardcoded theme copy.

Recommended PDP structure:

```text
UN/01 — TEE/001
Product name
Price
Colour
Size
Add to bag

FORM
FABRIC
DETAIL
FIT
CODE
```

## Launch-001 Product Context

`runs/launch-001` contains a Gate 2 approved 12-product candidate launch for concept development. Prices and costs are proposed SGD targets pending supplier and owner confirmation.

Approved-for-development assortment:

| Concept | Product | Role | Collection | Proposed SGD |
| --- | --- | --- | --- | ---: |
| `UMK-001` | Index Heavy Tee | Core | EVERYDAY INDEX | 79 |
| `UMK-005` | Index Boxer Brief | Core | EVERYDAY INDEX | 42 |
| `UMK-009` | Index Poplin Shirt | Volume | EVERYDAY INDEX | 149 |
| `UMK-013` | Index Easy Short | Volume | EVERYDAY INDEX | 119 |
| `UMK-017` | Close Long Trunk | Add-on | CLOSE FORM | 42 |
| `UMK-019` | Close Rib Tank | Add-on | CLOSE FORM | 42 |
| `UMK-031` | Pulse Movement Tee | Core | PULSE QUIET | 79 |
| `UMK-034` | Pulse Training Short | Volume | PULSE QUIET | 119 |
| `UMK-037` | Pulse Pack Shell | Image | PULSE QUIET | 189 |
| `UMK-048` | Transit Pack Overshirt | Image | TRANSIT STANDARD | 149 |
| `UMK-051` | Transit Travel Trouser | Core | TRANSIT STANDARD | 119 |
| `UMK-057` | Transit Tote | Image | TRANSIT STANDARD | 39 |

These are not final Shopify products until names, product IDs, materials, fit, sizes, prices, imagery, stock, and launch operations are confirmed.

## Build Gates

Before implementation:

- Confirm Shopify admin access or theme repo workflow.
- Confirm whether to scaffold from a fresh Dawn theme or adapt an existing theme.
- Confirm which product becomes `UM-TEE-001`.
- Confirm whether concept visuals can appear in the development storefront.

Before staging review:

- Theme Check passes.
- Mobile and desktop QA pass.
- Navigation, variant selection, add to cart, cart, and form states are checked.
- Product content is sourced from Shopify data/metafields.
- Concept visuals, if used, remain internally understood as concept visuals, not factory specifications.

Before production:

- Final product facts are approved.
- Policies are supplied.
- Inventory and fulfilment are configured.
- Taxes, duties, shipping territories, returns, analytics, consent, and privacy are approved.
- Products remain draft until explicit approval to publish.
