# skill-auditor

> **Version**: 2.0.0 · **Scope**: workspace · **Author**: Fábio Ferreccio

## Overview

The **Skill Auditor** performs impartial, evidence-based technical, architectural, security, and token-efficiency audits of existing Agent Skills (`SKILL.md` and auxiliary files). It operates in **Dual-Mode** via an inline Context Loading Graph:
- **FAST Mode (Default):** 7-section report with zero extra reference reads and zero network calls.
- **DEEP / Master Edition Mode:** Loads `references/deep-master-framework.md` on demand for a 13-section engineering audit, Promise-to-Implementation matrix, optional web market benchmark, and 12-question final decision framework.

## Architecture

```text
skills/skill-auditor/
├── SKILL.md                             ← Lean kernel + Context Loading Graph
├── README.md                            ← Documentation
├── scripts/
│   └── inspect-skill.mjs                ← Deterministic inventory, byte/line/frontmatter inspector
├── references/
│   └── deep-master-framework.md         ← Loaded ONLY in DEEP / Master Edition mode
├── examples/
│   └── basic-usage.md
└── tests/
    └── eval-suite.md
```

## When to Use

- Auditing or reviewing an existing `SKILL.md` before release or refactoring (FAST mode)
- Running deep comparative benchmarks and production-readiness audits (DEEP / Master Edition mode)
- Measuring static/dynamic token burn, dead files, and security trust boundaries

## When NOT to Use

- Creating a brand-new skill from scratch (use `skill-creator`)
- Reviewing regular application source code (use `code-review` or `quality-gate`)

## Installation

```bash
# Workspace scope
npx antigravity install skill-auditor

# Global scope
npx antigravity install skill-auditor --global
```

## Deterministic Inspector CLI

```bash
node skills/skill-auditor/scripts/inspect-skill.mjs --path skills/skill-creator
```

## Limitations

- Purely `STATIC` audits cannot certify "Validated in Production".
- Token counts from `inspect-skill.mjs` are rough estimates (`chars / 4`), not exact tokenizer counts.

## Security

| Access | Level |
| :--- | :--- |
| Filesystem | read |
| Terminal | sandboxed |
| Network | true *(used ONLY in DEEP/Comparative mode for external market benchmarks)* |

## License

[MIT](../../LICENSE)
