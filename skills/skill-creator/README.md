# skill-creator

> **Version**: 3.1.0 · **Scope**: workspace · **Author**: Fábio Ferreccio

## Overview

The **Skill Creator** is a meta-skill that designs, scaffolds, and validates production-ready Antigravity Skills in `skills/<skill-name>/`. It combines adaptive decision-tree discovery (1-by-1 questioning with no arbitrary cap), a Skill Fit Test, deterministic Node.js scaffolding, Progressive Disclosure references, and repository validation.

## Architecture

```text
skills/skill-creator/
├── SKILL.md                               ← Lean kernel (< 150 lines)
├── README.md                              ← Documentation
├── scripts/
│   └── scaffold-skill.mjs                 ← Deterministic directory + template scaffolder
├── references/                            ← Loaded on demand (Progressive Disclosure)
│   ├── architecture-and-levels.md         ← Types, complexity levels 1–5, anti-patterns
│   └── conventions-and-safety.md          ← Naming, security profiles, trust boundaries
├── examples/
│   └── create-sql-validator.md
└── tests/
    └── test-creation-lifecycle.md
```

## When to Use

- Creating a new Antigravity Skill from scratch for this registry
- Scaffolding a new skill directory with compliant frontmatter, docs, examples, and eval tests
- Validating whether a recurring workflow actually deserves to become a skill (Skill Fit Test)

## When NOT to Use

- Auditing, reviewing, or refactoring an existing skill (use an auditor or `repository-maintainer`)
- Writing regular application code, one-off scripts, or answering general conceptual questions

## Installation

### Workspace Scope (registry / project shared)
```bash
npx antigravity install skill-creator
```
Located at: `skills/skill-creator/`

### Global Scope (personal reusable)
```bash
npx antigravity install skill-creator --global
```
Located at: `~/.gemini/antigravity/skills/skill-creator/`

## Usage

Activate with phrases like:
- `"Create a new skill for validating SQL migrations"`
- `"Scaffold a skill called release-notes-writer"`
- `"Add a skill to the registry"`

### Deterministic Scaffolder CLI

```bash
node skills/skill-creator/scripts/scaffold-skill.mjs --name my-skill --level 3 --scope workspace
```

## Pre-Delivery Audit Gate

Before delivery, the skill runs `skills/skill-auditor/scripts/inspect-skill.mjs` on every created skill (deterministic checks: line/byte limits, description length, negative boundary, unreferenced files). For Level 3+ skills it also delegates a FAST `skill-auditor` audit to an isolated subagent and fixes P0/P1 findings (max 2 revisions). Requires `skill-auditor` installed; otherwise the gate is reported as skipped.

## Limitations

- Requires Node.js >= 18 to execute `scripts/scaffold-skill.mjs` and `npm run validate:*`.
- Does not execute LLM-based runtime benchmarks automatically; generates structured eval suites in `tests/`.

## Security

| Access | Level |
| :--- | :--- |
| Filesystem | read-write |
| Terminal | sandboxed |
| Network | false |

## License

[MIT](../../LICENSE)
