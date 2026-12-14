# feature-specification

Consolidates `scope-architect`, `spec-driven-development`, and `retrospective-agent` into one cohesive feature-lifecycle skill covering scope clarification, specification & multi-agent planning, and optional post-delivery retrospectives.

## Purpose

- **Scope Clarification**: Silent repo recon + adaptive decision-tree interviews for unresolved ambiguities.
- **Spec & Multi-Agent Plan**: Deterministic `*.spec.md` and conflict-free wave plans (`*.plan.md`) separating requirements from implementation.
- **Post-Delivery Retrospective**: Opt-in session/PR root-cause learning and rule pruning proposals.

## Usage

- *"Interview me to lock requirements and produce a feature spec and implementation plan."*
- *"Run a retrospective on this PR and propose rule updates for `AGENTS.md`."*

## Examples

- [Brownfield Microservice Orchestration](examples/brownfield-microservice-orchestration.md)
- [End-Client SaaS Feature Scoping](examples/end-client-saas-feature-scoping.md)
- [Greenfield SDD](examples/greenfield.md)
- [Session Retrospective](examples/01-session-retrospective.md)

## Limitations

- Product opportunity discovery and RICE/WSJF prioritization remain in `product-manager`.
- Never writes rule files (`AGENTS.md`, `coding-standards.md`) or implements plans without explicit user approval.
