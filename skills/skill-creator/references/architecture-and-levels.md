# Architecture Types, Complexity Levels & Anti-Patterns

Load this reference only when designing Level 3+ skills or non-trivial multi-step workflows.

## Architecture Types

| Type | Use When |
| :--- | :--- |
| **Single Skill** | One focused responsibility and activation boundary |
| **Reviewer / Auditor** | Audits, validates, or critiques existing code, schemas, or artifacts |
| **Generator** | Produces structured files, boilerplate, docs, or configs |
| **Static Knowledge** | Pure domain reference, conventions, or standards |
| **Orchestrator / Suite** | Multi-phase pipeline or related capabilities sharing context |

## Complexity Levels

| Level | Structure | When to Use |
| :---: | :--- | :--- |
| **1** | `SKILL.md` + `README.md` + `examples/` + `tests/` | Simple standards, checklists, or single-step tasks |
| **2** | Level 1 + rich examples & eval cases | Repeatable workflows with clear decision trees |
| **3** | Level 2 + `scripts/` | Deterministic tasks (scaffolding, parsing, validation, CLI wrappers) |
| **4** | Level 3 + `references/` | Complex domains requiring Progressive Disclosure (keep `SKILL.md` < 200 lines) |
| **5** | Level 4 + MCP / external integrations | Autonomous operators or multi-tool pipelines |

## Creation Anti-Patterns (Avoid)

- **Monolith `SKILL.md`:** Exceeding 200 lines when heavy detail belongs in `references/`.
- **Missing Negative Triggers:** Omitting `Do NOT use for...` in `description`, causing false positives.
- **LLM Doing Deterministic Work:** Using the LLM to create folders/templates or parse structured data when a small script in `scripts/` is faster and 100% reliable.
- **Uncapped Loops:** Defining `revise until pass` without `max_retries` and user escalation.
- **Redundant Micro-Files:** Splitting the same concept across 5+ files that all get loaded sequentially.
- **Copy-Paste Security:** Requesting `read-write` or `network: true` for a read-only skill.
