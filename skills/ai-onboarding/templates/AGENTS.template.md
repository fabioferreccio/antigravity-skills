# {{PROJECT_NAME}}

<!-- AGENTS.md — Canonical cross-tool context & execution contract.
     Keep under 150 lines so every AI assistant loads 100% of it reliably. -->

## Mandatory Execution Contract (Read Before Any Edit)

1. **Inspect before editing**: Read the matching **Golden-Path Reference** below and neighboring files before writing new code.
2. **Respect Legacy Landmines**: Never edit generated files or violate listed **Sacred Invariants**.
3. **Never invent**: Verify file paths, symbols, env vars, and script names on disk before referencing them.
4. **Verify before finishing**: Run `{{CMD_LINT}}` and `{{CMD_TEST}}` (or `{{CMD_BUILD}}`) after changes and report observed results.
5. **Ask on uncertainty**: Do not guess destructive actions, schema migrations, or undocumented business rules.

## Project Overview

{{PROJECT_OVERVIEW}}

## Architecture & Golden-Path References

```
{{ARCHITECTURE_TREE}}
```

| Layer / Concern | Directory | Golden-Path Anchor (`file:line`) |
|---|---|---|
{{ARCHITECTURE_TABLE}}

## Tech Stack & Verified Commands

- **Stack**: {{LANGUAGE}} · {{FRAMEWORK}} · {{PACKAGE_MANAGER}} · {{DATABASE}} · {{TEST_FRAMEWORK}}

| Task | Verified Command | Source |
|---|---|---|
| Install | `{{CMD_INSTALL}}` | {{CMD_INSTALL_SRC}} |
| Dev | `{{CMD_DEV}}` | {{CMD_DEV_SRC}} |
| Lint / Typecheck | `{{CMD_LINT}}` | {{CMD_LINT_SRC}} |
| Test | `{{CMD_TEST}}` | {{CMD_TEST_SRC}} |
| Build | `{{CMD_BUILD}}` | {{CMD_BUILD_SRC}} |
{{EXTRA_COMMANDS}}

## Actionable Conventions & Guardrails

{{CONVENTIONS}}
<!-- Format every item as: IF <condition/glob> -> MUST <pattern> | NEVER <anti-pattern> | VERIFY <cmd> -->

## Legacy Landmines & Sacred Invariants

{{BOUNDARIES}}
<!-- Include generated files, dual/deprecated patterns, migration rules, and high-blast-radius paths. -->

## Pointers & Rule Packs

{{POINTERS}}
