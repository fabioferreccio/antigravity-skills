# product-manager

> **Version**: 2.0.0 · **Scope**: workspace · **Author**: Fábio Ferreccio

## Overview

Senior Product Manager Agent that guides **active field discovery**, **deep product behavior design**, **short vertical value slicing**, **strict SemVer release governance** (`alpha` → `beta` → `rc` → Official GA; `0.x.y`, `X.0.0`, `X.Y.0`, `X.Y.Z`), and **conflict-free multi-agent engineering handoffs** grounded in real codebase feasibility.

## When to Use

- Running field research (competitors, UX patterns, domain pitfalls) alongside codebase reconnaissance before defining a product
- Thinking through concrete product behavior: user journeys, state matrices, `BR-XX` business rules, and `Given/When/Then` edge-case scenarios
- Breaking initiatives into short, end-to-end **Vertical Value Slices** with rigorous scope/tasks (INVEST)
- Planning releases with strict **Semantic Versioning** (`0.x.y`, `X.0.0`, `X.Y.0`, `X.Y.Z`) and maturity stages (`alpha`, `beta`, `rc`, Official GA)
- Prioritizing backlogs (RICE/WSJF/Kano), writing PRDs/ADRs/A-B specs, or generating Multi-Agent Engineering Handoff Packs

## When NOT to Use

- Direct code implementation or static code reviews (use `engineering-review` or `backend-architect`/`frontend-architect`)
- Prompt optimization (use `prompt-engineering`)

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
| **Ticket Triage** | Single feature/ticket evaluation | Structured analysis with field context, behavior & repo feasibility |
| **Backlog Sprint** | Multiple items to rank | Prioritized table with code-calibrated RICE/WSJF |
| **PRD Generation** | New feature/initiative | Full PRD with field research, behavior, scenarios, slices & SemVer |
| **Epic & Value Slicing** | Large initiative | Short vertical value slices, INVEST tasks, SemVer targets & risk matrix |
| **Release & SemVer Plan** | Versioning / roadmap / launch | SemVer classification (`0.x.y`, `X.0.0`, `X.Y.0`, `X.Y.Z`) + `alpha`/`beta`/GA gates |
| **Initiative Audit** | Existing roadmap/RFC | Go/No-Go analysis |
| **Experiment Design** | Hypothesis to validate | A/B experiment spec with guardrails + rollback |
| **Delta / Refinement** | Surgical update to existing spec | Before/after diff preserving stable IDs + downstream alert |
| **Release & Launch Docs** | Delivered feature | SemVer-aligned Release Notes, Manual, FAQ, or Launch Comms |
| **Engineering Handoff** | Approved GO initiative | Wave DAG, specialist agent roles, disjoint file ownership & gates |

## Directory Structure

```
product-manager/
├── SKILL.md                                   # Core skill kernel
├── README.md                                  # Documentation
├── references/
│   ├── product-thinking-and-discovery.md      # Field research protocol + product behavior & scenarios
│   ├── semver-and-value-slicing.md            # Vertical value slicing, scope discipline & SemVer/stage matrix
│   ├── codebase-recon-and-handoff.md          # Phase 0 repo scan, 1-by-1 interview & Multi-Agent Handoff Pack
│   ├── bet-size-and-refinement.md             # Bet-size calibration, ask_question protocol & delta mode
│   ├── release-and-launch-docs.md             # SemVer-aligned release notes, manual, FAQ & launch comms
│   ├── frameworks.md                          # RICE, WSJF, Kano, Opportunity Scoring
│   ├── templates.md                           # PRD, User Story, ADR, Epic, A/B templates
│   └── principles.md                          # Operational principles
├── graph/
│   ├── workflows.yaml                         # Agentic cycle definition
│   └── heuristics.yaml                        # Decision rules for modes, frameworks, verdicts
├── examples/
│   ├── example-01-ticket-triage.md
│   ├── example-02-backlog-sprint.md
│   └── example-03-discovery-and-semver-roadmap.md
└── tests/
    └── eval-suite.yaml                        # Evaluation suite
```

## Limitations

- Does not connect directly to external Jira/Linear SaaS APIs.
- Quantitative business impact scores require user-provided baseline KPIs (ARR, churn, conversion); technical effort/confidence are calibrated against workspace code.

## Security

| Access | Level |
|---|---|
| Filesystem | `read-write` |
| Terminal | `sandboxed` |
| Network | `true` (read-only web search for field discovery; all external content treated as untrusted data) |

## Changelog

See the main [CHANGELOG.md](../../../CHANGELOG.md) for version history.

## License

[MIT](../../../LICENSE)
