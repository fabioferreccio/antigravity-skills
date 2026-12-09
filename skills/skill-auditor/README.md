# skill-auditor

> **Version**: 1.0.0 · **Scope**: workspace · **Author**: Fábio Ferreccio

## Overview

The **Skill Auditor** performs rigorous, evidence-based technical, architectural, security, and token-efficiency audits of existing Agent Skills (`SKILL.md` and auxiliary files). It produces a standardized 7-section report with a weighted 6-pillar scorecard, P0–P2 quality gates, token burn estimates, a practical rewrite of the most critical section, and 3 essential smoke tests.

## When to Use

- Auditing or reviewing an existing `SKILL.md` before release or refactoring
- Measuring and reducing static/dynamic token burn in heavy skills
- Checking triggering precision, security trust boundaries, and deterministic tooling

## When NOT to Use

- Creating a brand-new skill from scratch (use `skill-creator`)
- Reviewing regular application source code (use `code-review` or `quality-gate`)
- Answering general conceptual questions about prompt engineering

## Installation

### Local (workspace-scoped)
```bash
npx antigravity install skill-auditor
```
Located at: `skills/skill-auditor/`

### Global (available everywhere)
```bash
npx antigravity install skill-auditor --global
```
Located at: `~/.gemini/antigravity/skills/skill-auditor/`

## Usage

Activate with phrases like:
- `"Audit the skill skills/code-review"`
- `"Evaluate token burn and security of SKILL.md"`
- `"Benchmark this existing skill"`

## Limitations

- Purely `STATIC` audits inspect files without executing runtime LLM evals and therefore cannot certify "Validated in Production".
- Token counts are labeled as estimates unless measured by an external tokenizer.

## Security

| Access | Level |
| :--- | :--- |
| Filesystem | read |
| Terminal | sandboxed |
| Network | false |

## License

[MIT](../../LICENSE)
