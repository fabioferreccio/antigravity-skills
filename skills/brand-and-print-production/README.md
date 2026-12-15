# brand-and-print-production

Designs corporate brand identity systems, Pantone/CMYK/OKLCH specifications, stationery, merchandise dielines, and CMYK print preflight conversions.

## Purpose

Split from the former `image-media-engine` monolith to isolate brand identity architecture and physical print preflight workflows with explicit resolution and color-profile gates.

## Usage

- Run brand alignment discovery and define Pantone/CMYK/OKLCH brand specs.
- Convert RGB artwork to print-ready CMYK with 3mm bleed and PPI validation (`scripts/print-preflight-convert.py`).

## Examples

- [Branding Corporate Identity Brandbook](examples/branding-corporate-identity-brandbook.md)

## Limitations

- Requires Python 3 with Pillow (`PIL`) for automated preflight conversion.
- Cannot fabricate missing pixel density for low-resolution source images on large-format prints.
