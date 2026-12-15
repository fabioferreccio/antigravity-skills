# image-processing-and-vectorization

Processes raster images, performs high-precision bitmap-to-SVG vectorization, applies color space engineering, and optimizes web media (AVIF/WebP).

## Purpose

Split from the former `image-media-engine` monolith to provide a focused, deterministic workflow for bitmap-to-SVG vectorization, batch raster pipelines, color math, and web image optimization.

## Usage

- Vectorize a logo PNG/JPG into pure SVG paths (`scripts/vectorize-image.py`).
- Batch process catalog or real estate images (`scripts/batch-image-processor.py`).
- Generate responsive AVIF/WebP assets and `srcset` markup (`scripts/process-web-image.js`).

## Examples

- [High-Precision Vectorization Pipeline](examples/high-precision-vectorization-pipeline.md)
- [Web E-Commerce Frontend Pipeline](examples/web-ecommerce-frontend-pipeline.md)

## Limitations

- Requires local Python 3 (`opencv-python`, `numpy`, `pillow`) or Node.js depending on the selected script.
- Photographic gradients should remain raster (AVIF/WebP) rather than being vectorized into oversized SVGs.
