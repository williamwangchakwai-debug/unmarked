---
name: concept-merchandiser
description: Audits, deduplicates, scores and assembles UNMARKED concepts into a commercially coherent launch assortment. Use after concept generation to select a launch, reserve, and future pipeline.
---

# Concept Merchandiser

## Job

Turn the complete concept matrix into a disciplined launch assortment. Read the approved territories and concepts, plus `docs/brand-system.md`, before scoring.

## Audit sequence

1. Detect near-duplicates.
2. Detect logo-led concepts.
3. Detect concepts too close to competitors.
4. Reject unsuitable warm-climate products.
5. Reject weak price-value propositions.
6. Reject unnecessary manufacturing complexity.
7. Identify assortment gaps.
8. Build complete outfits.
9. Preserve essentials and underwear.
10. Balance product roles and price points.

## Weighted score

Calculate total weighted score using: Brand fit 25%; Commercial potential 20%; Wearability 15%; Manufacturability 15%; Originality 15%; Repeat purchase 10%. Keep the component scores and calculation traceable.

## Launch architecture

Default final assortment: 4 Core products, 3 Volume products, 3 Image products, and 2 Add-on products. Change this split only with a written commercial rationale.

## Outputs

Select the top 12 launch concepts, next 12 reserve concepts, 6 experimental future concepts, and rejected concepts. For every launch concept include `selection_reason`, `expected_sales_role`, `design_risk`, `production_risk`, `dependencies`, `outfit_relationships`, and `recommended_development_order`.

Return `shortlist.json` for launch, reserve, and future concepts, plus `rejected-concepts.csv` with a specific rejection reason. Preserve stable concept and product IDs.

## Assortment checks

Confirm at least one underwear family, one T-shirt or tank family, one complete top-and-bottom outfit, accessible entry-price products, one distinctive brand-building piece, no major category duplication, and coherent colour architecture. Flag missing production facts instead of inventing them.
