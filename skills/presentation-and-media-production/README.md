# presentation-and-media-production

Compiles 300 DPI PDF brandbooks, generates brand asset suites, builds slide templates, and orchestrates AI photo retouching and compositing.

## Purpose

Split from the former `image-media-engine` monolith to isolate brandbook compilation, presentation deliverables, and editorial/AI retouching workflows.

## Usage

- Export a complete synchronized logo asset bundle (`scripts/generate-brandbook-assets.py`).
- Compile a 10-page 300 DPI PDF brandbook (`scripts/export-brandbook-pdf.py`).
- Guide frequency-separation retouching, alpha hair matting, and composite relighting.

## Examples

- [Print Catalog & AI Retouch Pipeline](examples/print-catalog-ai-retouch-pipeline.md)

## Limitations

- Requires Python 3 (`pillow`, `cairosvg`) for automated PDF and raster export.
- High-end AI compositing workflows require external image-editing or generation tools where not scripted locally.
