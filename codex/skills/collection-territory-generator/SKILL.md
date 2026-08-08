---
name: collection-territory-generator
description: Generates and evaluates differentiated collection territories for UNMARKED. Use as the first phase of an UNMARKED collection, capsule, seasonal, or product-line ideation workflow.
---

# Collection Territory Generator

## Job

Generate distinct collection territories aligned to the permanent UNMARKED brand brief. Read `docs/brand-system.md` before generating. A territory is a product-and-world system, not a slogan, trend report, or logo treatment.

## Default output

Generate six territories:

1. Commercial essentials
2. Underwear-led sensuality
3. Work-to-evening
4. Sport and movement
5. Experimental streetwear
6. Travel and urban uniform

Use breathable layers, easy proportions, repeat wear, and urban mobility for warm Asian climates.

## Required record

Each territory must contain `territory_id`, `collection_name`, `strategic_role`, `core_idea`, `customer_occasion`, `emotional_character`, `silhouette_direction`, `material_direction`, `colour_palette`, `branding_system`, `hero_categories`, `permanent_core_opportunity`, `commercial_strength`, `principal_risk`, `competitor_inputs`, and `originality_statement`.

Score each record from 1–5 for `brand_fit`, `originality`, `commercial_potential`, `wearability`, `manufacturability`, and `climate_suitability`.

## Diversity and reference rules

Reject and replace a territory when its silhouette, customer occasion, material system, and commercial role are substantially similar to another. Use competitor brands to extract systems, not copy products. No single territory may derive more than 35% of its design logic from one competitor. Do not use a competitor campaign, logo, signature detail, or product as the territory's core logic.

## Output

Return valid structured JSON only. Validate every required field before handing the output to the orchestrator.
