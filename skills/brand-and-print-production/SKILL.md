---
name: brand-and-print-production
description: >
  Designs brand identity systems, Pantone/CMYK specs, dielines, and print preflight.
  Do NOT use for SVG vectorization, web AVIF/WebP, or AI photo retouching.
compatibility: Requires Python 3 (Pillow) for print preflight conversion scripts.
metadata:
  version: "1.0.0"
  author: Fábio Ferreccio
  tags:
    - branding
    - brand-identity
    - print-preflight
    - cmyk
    - pantone
  scope: workspace
  triggers:
    - "brand identity discovery"
    - "pantone cmyk color matrix"
    - "print preflight 3mm bleed cmyk"
    - "merchandise stationery dieline"
  tools:
    - filesystem
    - terminal
  security:
    network: false
    filesystem: read-write
    terminal: sandboxed
---

# Goal

Produce specification-grade corporate brand identity systems and print-ready CMYK preflight deliverables with accurate bleed, color profiles, and resolution checks.

# Use When

- Conducting brand identity discovery, defining logo geometry/thesis, or building Pantone/CMYK/RGB/OKLCH color matrices.
- Designing corporate stationery, apparel/merchandise mockups, or packaging dielines.
- Preparing flyers, catalogs, or banners for offset/digital print (3mm bleed, rich black, effective PPI, ICC CMYK conversion).

# Do Not Use When

- Vectorizing bitmaps into SVG or optimizing web images (AVIF/WebP) — use `image-processing-and-vectorization`.
- Compiling multi-page 300 DPI PDF brandbooks, slide decks, or performing AI portrait retouching — use `presentation-and-media-production`.

# Procedure

1. Inspect existing project brand files (e.g., `.media-engine/projects/<client_id>/BRAND_SPEC.md`) before asking discovery questions.
2. Ask only unresolved brand/print questions (target print process, ICC profile, substrate, dimensions).
3. Load only the relevant reference file on demand:
   - Brand strategy, discovery, color matrix, dielines: `references/branding-identity-brandbook.md`
   - Print preflight, bleed, effective PPI, PDF/X: `references/print-preflight-production.md`
   - Persistent brand state & surgical state locking: `references/orchestration-memory-sdd.md`
4. Run print preflight conversion relative to this skill's installed directory (`<skill-dir>`):
   - `python "<skill-dir>/scripts/print-preflight-convert.py" ...`
5. Confirm with the user before writing or updating persistent client memory files.

# Contract

- **Input**: Brand brief or source artwork, target dimensions, and print/ICC requirements.
- **Output**: Brand specification or print-ready CMYK asset with bleed and PPI verification report.
- **Stop if**: Source resolution is too low for target print size or ICC/Pillow dependencies are unavailable — warn explicitly instead of upscaling blindly or simulating conversion.
