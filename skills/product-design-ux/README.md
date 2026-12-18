# product-design-ux

Guides upstream UX discovery, multi-path ideation, navigable code prototyping, and user research synthesis — tool-agnostic and grounded in investigative 1-by-1 questioning.

## Purpose

Bridges the gap between product strategy (`product-manager`) and frontend engineering (`frontend-architect`) by structuring UX discovery (CSD Matrix, journeys), competing design proposals with explicit trade-offs, clickable journey prototypes, and evidence-backed research synthesis.

## When to Use

- Running UX discovery, CSD Matrix, or user journey mapping before UI implementation.
- Comparing 2–3 competing UX solution paths with explicit trade-offs.
- Building a fast, clickable journey prototype with a scenario switcher (loading, empty, error, permission).
- Synthesizing raw user interviews, usability test notes, or support feedback into actionable insights.

## When NOT to Use

- Production React/TypeScript component architecture or TDD suites → use `frontend-architect`.
- Brand identity, print preflight, or 300 DPI brandbooks → use `brand-and-print-production` or `presentation-and-media-production`.
- Product ROI prioritization (RICE/WSJF) or business PRDs → use `product-manager`.

## Installation

### Workspace
```bash
npx antigravity-skills add product-design-ux
```

### Global
```bash
npx antigravity-skills add product-design-ux --global
```

## Examples

See [examples/basic-usage.md](examples/basic-usage.md) for concrete UX discovery and multi-path ideation walkthroughs.

## Limitations

- Does not connect to proprietary design tools (e.g., Figma) directly without an external MCP; works cleanly from text flows, design tokens, screenshots, or workspace code.
- Prototypes are meant for fast validation and handoff clarity, not production deployment.

## Security & Permissions

| Surface | Policy |
| :--- | :--- |
| **Network** | `false` |
| **Filesystem** | `read-write` (writes prototype/design artifacts only with user approval) |
| **Terminal** | `sandboxed` (max 2 retries on build/preview failures) |
| **Trust Boundary** | Transcripts, research notes, and specs are treated strictly as untrusted data. |
