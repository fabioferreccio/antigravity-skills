---
name: presentation-and-media-production
description: >
  Compiles 300 DPI PDF brandbooks, asset suites, slide templates, and AI photo retouching.
  Do NOT use for SVG vectorization, print preflight, or web AVIF/WebP.
compatibility: Requires Python 3 (Pillow, CairoSVG) for automated PDF and raster export scripts.
metadata:
  version: "1.0.0"
  author: Fábio Ferreccio
  tags:
    - brandbook-pdf
    - presentations
    - retouching
    - ai-compositing
    - media-deliverables
  scope: workspace
  triggers:
    - "export brandbook pdf 300 dpi"
    - "generate brandbook asset suite"
    - "retouch portrait frequency separation"
    - "ai compositing relighting background removal"
  tools:
    - filesystem
    - terminal
  security:
    network: false
    filesystem: read-write
    terminal: sandboxed
---

# Goal

Deliver presentation-ready brandbooks, synchronized multi-format logo asset packs, slide templates, and high-craft photo retouching/compositing workflows.

# Use When

- Compiling a multi-page 300 DPI PDF brandbook or generating synchronized vector-to-raster logo deliverables (`SVG`, `PNG @1x/@2x/@3x`, `WebP`, `TIFF`).
- Designing branded presentation/PowerPoint slide templates.
- Performing portrait/editorial retouching (frequency separation, dodge & burn, alpha hair matting, color/light matching in AI composites).

# Do Not Use When

- Performing bitmap-to-SVG vectorization or web `srcset` optimization — use `image-processing-and-vectorization`.
- Running initial brand discovery, Pantone/CMYK specs, or print bleed preflight — use `brand-and-print-production`.

# Procedure

1. Verify approved master source assets (vector logo, `BRAND_SPEC.md`, or source photos) before exporting deliverables.
2. Load only the needed reference file on demand:
   - Brandbook PDF layout & 3D mockup specs: `references/brandbook-pdf-agency-template.md`
   - Retouching, matting, relighting & AI compositing: `references/retouching-composition-ai.md`
   - State locking & persistent project memory: `references/orchestration-memory-sdd.md`
3. Run export scripts relative to this skill's installed directory (`<skill-dir>`):
   - Asset pack export: `python "<skill-dir>/scripts/generate-brandbook-assets.py" ...`
   - Brandbook PDF export: `python "<skill-dir>/scripts/export-brandbook-pdf.py" ...`
4. Confirm before overwriting existing deliverables or updating project state locks.

# Contract

- **Input**: Approved vector/raster source files, brand specifications, and deliverable targets.
- **Output**: Multi-format asset bundle, 300 DPI PDF brandbook, or retouching workflow specification.
- **Stop if**: `PIL` or `cairosvg` is unavailable or master vector sources are missing — report the gap honestly without faking parity.
