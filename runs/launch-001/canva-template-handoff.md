# Canva template handoff status

Run: launch-001
Updated: 2026-07-21

## Source masters

- Product Concept Card master: DAHP1plS7IE
- Collection Review Board master: DAHP1rripN0

Both source masters were left untouched.

## Active Autofill copies created and saved

- Product Concept Card clean Autofill copy: DAHQBhkJQUw
- Collection Review Board clean Autofill copy: DAHQBsVSSvs

Earlier exploratory copies were not used for the final handoff:

- Product Concept Card exploratory copy: DAHP8BpXLYk
- Collection Review Board exploratory copy: DAHP8KOY-T0
- Product Concept Card repair copy, cancelled before save: DAHQBmol6bQ
- Collection Review Board repair copy, unused: DAHQBu34n9E
- Product Concept Card first Autofill copy, deprecated: DAHQBaZ4hgA
- Collection Review Board first Autofill copy, deprecated: DAHQBeH0sfY

## Brand Template publication

- Product Concept Card Brand Template: EAHQBnb3YKE
- Product URL: https://www.canva.com/brand/brand-templates/EAHQBnb3YKE
- Collection Review Board Brand Template: EAHQBk5i6ls
- Collection URL: https://www.canva.com/brand/brand-templates/EAHQBk5i6ls

Both templates were published from fresh copies. The source masters remain
untouched.

Deprecated Brand Templates retained for safety:

- Product Concept Card old Brand Template: EAHQBlSQh5k
- Collection Review Board old Brand Template: EAHQBlRfpRs

These old templates should not be used for new Autofill runs.

## Autofill dataset validation

Both published Brand Templates return non-empty Canva Autofill schemas.

### Product Concept Card

Validated template ID: EAHQBnb3YKE

Text fields confirmed:

- PRODUCT_ID_TEXT
- PRODUCT_NAME
- COLLECTION_TEXT
- CONCEPT_SUMMARY
- PRICE_SCORE
- SIGNATURE_DETAIL
- PRODUCT_ROLE_TEXT
- COLOURWAYS
- FABRIC
- VARIANT_ID
- SILHOUETTE
- FIT
- STATUS_TEXT

Image fields confirmed:

- HERO_IMAGE
- FRONT_IMAGE
- BACK_IMAGE
- DETAIL_IMAGE

Schema caveat:

- PRODUCT_ID
- COLLECTION
- PRODUCT_ROLE
- STATUS

These four inherited labels still appear in Canva's dataset as `image` fields
because Canva locks a field label to the original element type within the
template lineage. They are deprecated and ignored. Use the replacement fields
`PRODUCT_ID_TEXT`, `COLLECTION_TEXT`, `PRODUCT_ROLE_TEXT`, and `STATUS_TEXT`.

### Collection Review Board

Validated template ID: EAHQBk5i6ls

The collection template exposes a broad non-empty schema covering:

- collection story and direction fields
- colour and material fields
- 12 product image/name/meta slots
- outfit system slots
- scorecard fields
- approval/revision/rejection decision fields

Schema caveat:

- MODE
- MARKET
- SEASON

These inherited cover-page labels still appear as `image` fields for the same
Canva lineage reason. They are deprecated and ignored. Use the replacement
fields `MODE_TEXT`, `MARKET_TEXT`, and `SEASON_TEXT`.

## Recommended next step

Proceed with Autofill using the clean Brand Template IDs and replacement
`_TEXT` fields recorded in `canva-config.yaml`.
