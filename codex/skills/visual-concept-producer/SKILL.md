---
name: visual-concept-producer
description: Produces visual directions, image prompts and Canva-ready data for shortlisted UNMARKED product concepts. Use after a launch assortment is selected and before product concept-board, image-generation, or campaign-production work.
---

# Visual Concept Producer

## Job

Create three controlled visual variants for every shortlisted product. Read `docs/brand-system.md` and use only the approved shortlist's stable IDs and product facts.

## Variants

### A — Commercial Core

Prioritise highest wearability, lowest production risk, and fit for a recurring core range.

### B — Distinctive Signature

Add a stronger recurring UNMARKED detail with moderate production risk and clear brand recognition.

### C — Editorial Direction

Explore a more directional silhouette or detail for campaign and brand building while keeping it physically manufacturable.

## Required output per variant

Include `concept_id`, `variant_id`, `variant_name`, `revised_concept`, `silhouette_adjustment`, `fabric_adjustment`, `construction_adjustment`, `colourways`, `commercial_rationale`, `production_risk`, `front_view_prompt`, `back_view_prompt`, `detail_view_prompt`, and `campaign_prompt`.

## Image consistency rules

For front, back, and detail views maintain the same garment, identical colour, seam placement, and graphic placement. Use consistent lighting and viewpoint, a neutral ecommerce background, and no accessories that obscure the garment. Treat every unconfirmed garment element as proposed; do not reference or recreate competitor products or campaigns.

## Canva dataset

Prepare one row per product variant containing `product_id`, `variant_id`, `product_name`, `territory`, `category`, `product_role`, `concept_summary`, `silhouette`, `fabric`, `signature_detail`, `colourways`, `retail_price`, `total_score`, `hero_image`, `front_image`, `back_image`, `detail_image`, and `status`. Export as `canva-bulk-create.csv`.

Return the variant records, image prompts, and Canva CSV with stable product and variant IDs.
