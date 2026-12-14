# engineering-systems-review

Consolidates `enterprise-architect` and `staff-engineer` into a unified skill for systemic architecture/ADR reviews and cross-team technical standardization.

## Purpose

- **System Architecture & ADRs**: Evaluate distributed boundaries, ADRs, scalability bottlenecks, and systemic risks.
- **Org Scalability & Standards**: Detect cross-team duplication, evaluate shared-library ROI, and define incremental engineering standards.

## Usage

- *"Review this ADR for distributed consistency and single points of failure."*
- *"Audit duplication across services and evaluate whether a shared package is justified."*

## Examples

- [ADR Review](examples/example-01-adr-review.md)
- [Anti-Pattern Audit](examples/example-02-anti-pattern-audit.md)
- [Redundancy Audit](examples/example-01-redundancy-audit.md)
- [DORA Analysis](examples/example-02-dora-analysis.md)

## Limitations

- Cannot observe live production DORA telemetry unless metrics are supplied; marks missing operational metrics as unknown rather than estimating them.
