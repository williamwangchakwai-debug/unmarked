---
name: product-concept-generator
description: Generates a broad structured matrix of original and commercially viable UNMARKED product concepts. Use after collection territories are approved when building an apparel, underwear, essentials, accessory, or capsule concept pool.
---

# Product Concept Generator

## Job

Generate product concepts from approved collection territories. Read `docs/brand-system.md` and use only approved territory IDs.

## Default scale

- 10 concepts per territory
- 60 concepts total

## Category allocation

Across the total matrix generate approximately:

- 10 T-shirts and tanks
- 8 underwear and base layers
- 8 shirts and overshirts
- 8 sweatshirts and light knit layers
- 8 shorts and trousers
- 8 lightweight outerwear products
- 10 accessories and add-ons

Adjust only when the collection strategy clearly requires it.

## Required fields

Each CSV-compatible record must contain `concept_id`, `territory_id`, `product_name`, `category`, `subcategory`, `product_role`, `customer_occasion`, `concept_summary`, `silhouette`, `fit`, `main_fabric`, `fabric_weight`, `construction_feature`, `unmarked_signature_detail`, `branding_placement`, `colourways`, `target_retail_sgd`, `target_cost_sgd`, `climate_suitability`, `manufacturing_complexity`, `reference_systems`, `originality_statement`, `shopify_collection`, and `shopify_tags`.

## Product rules

Every concept must solve a credible customer need, have one or two meaningful design decisions, be differentiated by design rather than logo alone, work within an outfit, suit the target market and climate, and be credible for an early-stage DTC brand.

Apply the three-source rule: one fashion-system reference, one lifestyle or cultural reference, and one material, construction, or historical reference. Extract systems rather than copying products or campaigns. Identify proposed fabrics, costs, and prices as estimates until production is confirmed.

## Scoring

Score `brand_fit`, `originality`, `commercial_potential`, `wearability`, `manufacturability`, and `repeat_purchase` from 1–5. Calculate `total_score` out of 30.

## Output

Return CSV-compatible structured records only. Confirm stable IDs, all required fields, and an exact total score before handing records to the merchandiser.
