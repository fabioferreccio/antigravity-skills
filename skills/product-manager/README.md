# product-manager

> **Version**: 1.1.0 · **Scope**: workspace · **Author**: Fábio Ferreccio

## Overview

Senior Product Manager Agent that guides product discovery, prioritization, strategy, and engineering handoff. Combines **Phase 0 silent codebase feasibility reconnaissance**, **1-by-1 adaptive stakeholder interviewing** (with `(Recommended)` options), hypothesis-driven frameworks (RICE, WSJF, Kano, Opportunity Scoring), and **Conflict-Free Multi-Agent Engineering Handoff Packs** so approved GO initiatives translate directly into zero-error AI execution waves.

## When to Use

- Evaluating a new feature request or initiative grounded in real repository effort/debt
- Interviewing stakeholders 1-by-1 to turn vague ideas into testable hypotheses and MVPs
- Prioritizing a backlog for sprint/quarter planning with code-calibrated RICE/WSJF scores
- Generating PRDs, User Stories, ADRs, or A/B Experiment Specs
- Breaking down large epics into MVP slices and **Multi-Agent Execution Waves** (`Engineering & Agent Handoff` mode)

## When NOT to Use

- Direct code implementation without product evaluation (use `scope-architect` or `spec-driven-development`)
- Prompt optimization (use `prompt-engineering`)
- Pure static code review (use `code-review`)

## Installation

```bash
# Workspace
npx github:fabioferreccio/antigravity-skills install product-manager

# Global (Antigravity + Claude Code)
npx github:fabioferreccio/antigravity-skills install product-manager --all-clients --global
```

## Execution Modes

| Mode | When | Output |
|---|---|---|
| **Ticket Triage** | Single feature/ticket evaluation | 10-section structured analysis grounded in repo scan |
| **Backlog Sprint** | Multiple items to rank | Prioritized table with code-calibrated RICE/WSJF |
| **PRD Generation** | New feature/initiative | Full PRD document + explicit Non-Goals |
| **Epic Breakdown** | Large initiative | MVP slices + dependency map + risk matrix |
| **Initiative Audit** | Existing roadmap/RFC | Go/No-Go analysis |
| **Experiment Design** | Hypothesis to validate | A/B experiment spec with guardrails + rollback |
| **Engineering & Agent Handoff** | Approved GO initiative | Wave DAG, specialist agent roles, disjoint file ownership & verification commands |

## Directory Structure

```
product-manager/
├── SKILL.md                                   # Core skill kernel
├── README.md                                  # Documentation
├── references/
│   ├── codebase-recon-and-handoff.md          # Phase 0 repo scan, 1-by-1 interview & Multi-Agent Handoff Pack
│   ├── frameworks.md                          # RICE, WSJF, Kano, Opportunity Scoring
│   ├── templates.md                           # PRD, User Story, ADR, Epic, A/B templates
│   └── principles.md                          # Operational principles
├── graph/
│   ├── workflows.yaml                         # Agentic cycle definition
│   └── heuristics.yaml                        # Decision rules for modes, frameworks, verdicts
├── examples/
│   ├── example-01-ticket-triage.md
│   └── example-02-backlog-sprint.md
└── tests/
    └── eval-suite.yaml                        # Evaluation suite
```

## Limitations

- Does not connect directly to external Jira/Linear SaaS APIs (`network: false` by default).
- Quantitative business impact scores still require user-provided baseline KPIs (ARR, churn, conversion), though technical effort/confidence are calibrated automatically against workspace code.

## Security

| Access | Level |
|---|---|
| Filesystem | `read-write` |
| Terminal | `sandboxed` |
| Network | `false` |

## Changelog

See the main [CHANGELOG.md](../../../CHANGELOG.md) for version history.

## License

[MIT](../../../LICENSE)
