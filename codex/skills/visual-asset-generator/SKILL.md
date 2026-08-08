---
name: visual-asset-generator
description: Generates consistent UNMARKED garment concept visuals from approved product and variant specifications, validates consistency, and prepares assets for Canva. Use after visual-concept-producer and before Canva autofill or campaign concept production.
---

# Visual Asset Generator

## Purpose

Convert approved UNMARKED product variants into visual concept assets. Read the approved shortlist, `image-prompts.json`, `docs/brand-system.md`, and the visual-production brief before generating.

## Required inputs

For every variant require `concept_id`, `variant_id`, `product_name`, `category`, `silhouette`, `fit`, `fabric`, `fabric_weight`, construction details, signature detail, branding placement, colourway, and front, back, side, detail, flat-lay, and campaign prompts. Fill missing prompt types from the canonical garment specification; do not invent product facts.

## Generation sequence

Do not generate every image immediately.

### Pass 1 — Front-view exploration

Generate one front-view visual for every product variant. For 12 products × 3 variants, create 36 front-view images, one review contact sheet, score each image, and select one variant per product (or retain multiple only when requested).

### Pass 2 — Product consistency set

For selected variants only generate front, back, side or three-quarter, detail, and flat-lay views.

### Pass 3 — Campaign visual

Generate a styled campaign visual only after the garment consistency set passes review.

## Image requirements

Use the available image-generation API. Product views must be high resolution, full-garment, realistic, commercially plausible, and free of cropped hems, sleeves, props, random accessories, third-party logos, models, and unapproved typography. Use a warm light-grey or warm off-white seamless background, soft diffused studio lighting, frontal product-centred composition, natural drape, and realistic fabric texture.

## Consistency lock

Build and store a canonical garment specification before secondary views:

```json
{
  "canonical_product_id": "",
  "variant_id": "",
  "colour": "",
  "silhouette": "",
  "body_length": "",
  "shoulder_shape": "",
  "sleeve_shape": "",
  "neckline": "",
  "seams": [],
  "pockets": [],
  "closures": [],
  "branding": [],
  "fabric": "",
  "finish": ""
}
```

Include this specification in every later prompt. Do not reinterpret the garment between views.

## Validation and retries

Review product category, silhouette, colour, seams, pockets, branding, neckline, front/back construction, extra graphics, distortion, model errors, and third-party trademarks. Assign `PASS`, `REGENERATE`, or `MANUAL REVIEW`. Retry failed images once, then record remaining issues.

Name files `[product-id]*[variant-id]*[view]_v[version].png` and create:

```text
runs/[run-id]/visuals/
├── front-exploration/
├── approved-products/
├── rejected/
├── contact-sheets/
└── campaign/
```

## Handoff

Read `runs/[run-id]/canva-config.yaml` before any Canva action. Create `visual-assets.json` with `product_id`, `variant_id`, `view`, `local_path`, `generation_prompt`, `generation_status`, `validation_status`, `retry_count`, `canva_asset_id`, and `canva_upload_status`.

After an asset passes validation, upload it to Canva, store its Canva asset ID, replace local paths in the Canva dataset, and build `canva-autofill-payload.json`. Ensure all concept visuals display or carry: `CONCEPT VISUAL — NOT FACTORY SPECIFICATION`.
