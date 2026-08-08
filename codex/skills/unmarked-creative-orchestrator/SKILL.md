---
name: unmarked-creative-orchestrator
description: Run the complete UNMARKED collection-generation workflow from distinct collection territories through commercial product concepts, a launch shortlist, visual directions, and Canva-ready production data. Use when planning a new collection, capsule, seasonal reset, or founder-ready assortment recommendation.
---

# UNMARKED creative orchestrator

Read `docs/brand-system.md` and `docs/orchestrator.md`. Work with four specialist skills in this order: `collection-territory-generator`, `product-concept-generator`, `concept-merchandiser`, then `visual-concept-producer`. Carry outputs forward; never require the founder to transfer them manually.

## Inputs and defaults

Collect run mode, territory count, assortment size, season/date, market, and category constraints. If not supplied, use: LAUNCH; 6 territories; 60 concepts; a 12-product shortlist; 3 visual variants/product; Singapore and Hong Kong; warm-humid climate.

## Run the workflow

1. Generate territories and present six, recommending three at Gate 1.
2. Generate concepts from the approved territories; do not imitate competitors.
3. Merchandise and score the assortment; present a 12-product shortlist at Gate 2.
4. Create visual prompts and Canva-ready data for the approved shortlist.

When `AUTO_APPROVE=true`, select the highest-scoring options without stopping at either gate. Otherwise request only Gate 1 and Gate 2 approval.

## Validate each phase

Confirm required fields, UNMARKED fit, warm-climate suitability, commercial credibility, and distinction from adjacent concepts. Retry once if a territory scores below 4/5, overlaps materially, depends on slogans/logos, or is climate-inappropriate. Retry a product if it lacks a design feature, duplicates another concept, is commercially implausible, has unjustified high complexity, or falls below the current selection threshold. Record unresolved issues.

## Deliverables

Place a run's artifacts together and produce: `territories.json`, `concepts.csv`, `shortlist.json`, `rejected-concepts.csv`, `image-prompts.json`, `canva-bulk-create.csv`, `collection-summary.md`, and `founder-decision-brief.md`.

Before finalising, confirm underwear and men's essentials are represented, products create outfits, roles are balanced, stable product IDs exist, Shopify fields are complete, and no product is a direct competitor reproduction.
