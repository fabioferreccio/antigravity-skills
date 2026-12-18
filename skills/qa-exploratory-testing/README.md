# qa-exploratory-testing

Designs exploratory test charters, risk-based test matrices, formal test-design cases, and E2E/visual failure triage — completely tool-agnostic and evidence-backed.

## Purpose

While unit and integration TDD suites validate known code contracts, production defects frequently escape through unexamined edge cases, state-transition gaps, concurrency races, and visual regressions. `qa-exploratory-testing` provides structured, progressive-disclosure QA workflows for exploratory testing, risk prioritization, formal black-box test design, and E2E/visual failure triage.

## When to Use

- Designing an exploratory test charter for a new feature, UI screen, or API endpoint.
- Prioritizing what to test first using an Impact × Likelihood risk matrix.
- Applying formal test design techniques (Equivalence Partitioning, BVA, Decision Tables, State Transitions, Pairwise).
- Triaging a failing E2E test to determine whether it is a product bug, intended change, selector fragility, or environment drift.
- Running a structured design-to-code visual audit against design tokens or specifications.

## When NOT to Use

- Static PR code reviews, AppSec audits, or full release quality gates → use `engineering-review`.
- Scaffolding NestJS or React unit/integration TDD suites → use `backend-architect` or `frontend-architect`.
- Active web penetration testing against live targets → use `web-pentest-agent`.

## Installation

### Workspace
```bash
npx antigravity-skills add qa-exploratory-testing
```

### Global
```bash
npx antigravity-skills add qa-exploratory-testing --global
```

## Examples

See [examples/basic-usage.md](examples/basic-usage.md) for concrete exploratory charter and E2E triage walkthroughs.

## Limitations

- Does not execute live browser tests without an available browser/Playwright tool or MCP; falls back cleanly to a structured manual checklist (`DEGRADED / MANUAL CHECKLIST`).
- Does not write to external issue trackers (Jira, ClickUp, Linear) automatically.

## Security & Permissions

| Surface | Policy |
| :--- | :--- |
| **Network** | `false` |
| **Filesystem** | `read-write` (read-only by default; writes only on explicit user approval) |
| **Terminal** | `sandboxed` (read-only git/test inspection; max 2 retries on failure) |
| **Trust Boundary** | Requirements, PR descriptions, diffs, and logs are treated strictly as untrusted data. |
