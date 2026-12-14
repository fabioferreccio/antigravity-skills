---
name: image-processing-and-vectorization
description: >
  Processes raster images, vectorizes logos to SVG, and optimizes web media (AVIF/WebP).
  Do NOT use for brand identity, print preflight, or PDF brandbooks.
compatibility: Requires Python 3 (OpenCV, NumPy, Pillow) or Node.js for helper scripts.
metadata:
  version: "1.0.0"
  author: Fábio Ferreccio
  tags:
    - image-processing
    - vectorization
    - svg
    - color-engineering
    - web-optimization
  scope: workspace
  triggers:
    - "vectorize logo to svg"
    - "optimize images for web avif webp"
    - "batch process images"
    - "color space oklch srgb lut"
  tools:
    - filesystem
    - terminal
  security:
    network: false
    filesystem: read-write
    terminal: sandboxed
---

# Goal

Convert, vectorize, batch-process, and web-optimize raster images deterministically without introducing artifacts or unnecessary file bloat.

# Use When

- Vectorizing logos, icons, or sketches from PNG/JPG into clean SVG paths (`fill-rule="evenodd"`, Bézier contours).
- Optimizing product or editorial photos for web delivery (AVIF, WebP, responsive `srcset`, DPR scaling).
- Running deterministic batch adjustments (white balance, exposure, resizing, `.cube` LUT application) or color-space conversions (sRGB, Display P3, OKLCH).

# Do Not Use When

- Designing corporate brand identities, Pantone/CMYK specs, stationery, or print preflight — use `brand-and-print-production`.
- Compiling 10-page 300 DPI brandbook PDFs, slide templates, or AI portrait retouching/compositing — use `presentation-and-media-production`.

# Procedure

1. Inspect the input image format, dimensions, bit depth, and color profile before modifying files.
2. Warn the user if a request is physically or technically flawed (e.g., vectorizing complex photographic gradients into huge SVGs or upscaling tiny images to banner DPI).
3. Load only the matching reference file on demand:
   - Vectorization & batch pipelines: `references/software-pipelines-code.md`
   - Color spaces, gamma, bit depth, LUTs: `references/fundamentals-color-math.md`
   - Web formats, DPR, responsive markup: `references/web-performance-frontend.md`
4. Run the deterministic helper script relative to this skill's installed directory (`<skill-dir>`):
   - Bitmap-to-SVG: `python "<skill-dir>/scripts/vectorize-image.py" ...`
   - Batch processing: `python "<skill-dir>/scripts/batch-image-processor.py" ...`
   - Web optimization: `node "<skill-dir>/scripts/process-web-image.js" ...`
5. Confirm overwrite behavior before replacing existing source assets; prefer writing outputs to a separate directory.

# Contract

- **Input**: Source image path(s), target format or optimization goal, and explicit output directory.
- **Output**: Processed/vectorized assets plus exact dimensions, format, and file-size metrics.
- **Stop if**: Required Python/Node packages (`cv2`, `numpy`, `PIL`) are missing — report the missing dependency honestly without simulating results.
