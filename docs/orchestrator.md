# UNMARKED orchestrator

Use this as the control plane for work in this repository. Keep it current when a decision changes scope.

## Workstreams

| Request | Owner route | Source of truth | Completion signal |
| --- | --- | --- | --- |
| Brand copy, campaign language, naming | `unmarked-brand` | `docs/brand-system.md` | Voice is on-brand and claims are verified |
| New product, capsule, waitlist release | `unmarked-drop` | `script.js` + approved inputs | Product record and customer copy agree |
| Storefront UX, content structure, interactions | `unmarked-storefront` | `index.html`, `styles.css`, `script.js` | Mobile and primary flow are verified |
| Collection ideation through production data | `unmarked-creative-orchestrator` | approved run inputs + creative artifacts | Two founder gates or auto-approved final package |
| Garment concept visuals and Canva asset handoff | `visual-asset-generator` | approved variants + canonical garment specifications | Validated asset manifest and Canva-ready payload |
| Shopify commerce, CRM, fulfilment, analytics | owner decision required | `docs/shopify-build-readiness.md` + provider configuration | Development theme, data policy, and launch operations are approved |

## Operating loop

1. Classify the request into a workstream; split it only when dependencies are real.
2. Read the relevant skill and source of truth before drafting or editing.
3. Identify missing owner inputs. Use placeholders or stop before making an irreversible external claim.
4. Make the smallest coherent change across data, UI, and copy.
5. Verify the affected journey and record any open decision below.

## Release readiness

Before accepting a new drop or public waitlist launch, confirm: final product names; materials and fits; sellable prices; product imagery and rights; inventory policy; shipping territories and costs; returns and privacy policies; waitlist destination; analytics and consent; launch date and time zone.

## Shopify build route

Shopify is the intended launch commerce platform. Build using Shopify theme architecture, Dawn as the functional starting point, Shopify CLI, unpublished development/staging themes, modular sections and blocks, product metafields, and metaobjects where reusable content is needed.

Do not go headless for the initial launch. Do not edit the live production theme directly. Do not publish products automatically.

Initial prototype scope:

1. Homepage
2. `UN/01` collection page
3. PDP for `UM-TEE-001`

Scale the rest of the store only after these three pages feel recognisably UN/MARKED and pass QA.

## Decision register

| Decision | Status | Needed from owner |
| --- | --- | --- |
| Commerce platform | Direction set: Shopify | Confirm Shopify store/admin access, theme repo strategy, and development store or staging theme |
| Waitlist destination | Open | Choose email/CRM provider and consent copy |
| Drop 01 product truth | Open | Confirm names, stable SKUs, materials, sizes, prices, inventory, imagery, and which launch concept becomes `UM-TEE-001` |
| Operations markets | Open | Confirm launch territories, shipping, returns, tax handling |
| Product imagery status | Open | Confirm whether approved concept visuals may appear on storefront prototypes, labelled internally as concept visuals, or whether only non-product placeholders should be used |
| Policies and compliance | Open | Provide privacy policy, terms, returns, shipping, and any age/content requirements before public launch |
| GitHub remote | Complete | Local `main` tracks `origin/main` at `https://github.com/williamwangchakwai-debug/unmarked.git` |
| Shopify store connection | Connected | Store URL is `i0ztx1-an.myshopify.com`; live theme is `Horizon` `#199636451409`; unpublished theme is `Fabric` `#199636615249`; do not edit live theme directly |
