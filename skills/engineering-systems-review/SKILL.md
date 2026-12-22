---
name: engineering-systems-review
description: >
  Evaluates system architecture, ADRs, cross-team patterns, and technical
  standards. Do NOT use for module refactoring, PR diffs, or database tuning.
compatibility: Requires workspace read access to inspect repositories, pipelines, or ADRs.
metadata:
  version: "1.2.0"
  author: Fábio Ferreccio
  tags:
    - architecture
    - enterprise
    - staff-engineer
    - governance
    - adr
    - standards
  triggers:
    - review ADR or system architecture
    - evaluate cross-team redundancy
    - assess distributed system risks
    - standardize engineering patterns
    - review platform scalability
  scope: workspace
  tools:
    - filesystem
  security:
    network: false
    filesystem: read
    terminal: sandboxed
---

# Goal

Assess distributed system architecture, ADRs, organizational technical standards, and cross-team duplication with evidence-backed trade-offs and incremental adoption plans.

# Language

- **User interaction & reports:** Brazilian Portuguese (PT-BR).
- **Architectural diagrams, ADR templates, and identifiers:** English.

# Context Loading (Load Only Matching Mode)

| Mode | Trigger | Load On Demand |
|---|---|---|
| **System Architecture & ADRs** | ADRs, domain boundaries, distributed scale, systemic risks, Saga/Temporal | `references/enterprise-principles.md`, `references/enterprise-anti-patterns.md`, `references/enterprise-artifacts.md`, `references/enterprise-templates.md`, `references/architecture-fitness-and-capacity.md`, `graph/enterprise-heuristics.yaml`, `graph/enterprise-ontology.yaml`, `graph/enterprise-workflows.yaml` |
| **Org Scalability & Standards** | Cross-team duplication, shared libs, tech debt, delivery bottlenecks | `references/staff-principles.md`, `references/staff-anti-patterns.md`, `references/staff-templates.md`, `graph/staff-heuristics.yaml` |

# Modes & Procedure

## Mode 1: System Architecture & ADRs
1. Inspect existing ADRs, service boundaries, data flows, and failure modes in the repository.
2. Evaluate scalability limits, single points of failure, domain coupling, and governance trade-offs.
3. Produce an ADR review or system risk assessment with explicit assumptions, options, and reversibility notes. Apply the **3-Part ADR Gate** (recommend a new ADR only when *all three* hold: hard to reverse, surprising without context, and result of a real trade-off; keep ADRs concise and delete superseded ADRs since Git preserves history). Surface contradictions with existing ADRs only when real friction justifies reopening them.

## Mode 2: Org Scalability & Standards
1. Inspect code duplication, shared package candidates, CI/CD pipelines, and onboarding friction across modules/repos.
2. Challenge unnecessary abstractions first — verify whether a simpler local solution solves the bottleneck before proposing a shared library.
3. Propose incremental standardization with measurable adoption steps and rollback safety.

# Guardrails & Contract

- **No fabricated metrics:** NEVER invent DORA metrics (deployment frequency, lead time, MTTR, change failure rate), incident counts, or business KPIs. Mark unavailable telemetry explicitly as **unknown**.
- **Read-only analysis:** Do not create shared libraries, rewrite pipelines, or modify governance files without explicit user confirmation.
- **Stop if:** System context or target boundaries are missing — state what is unknown before recommending organization-wide changes.
