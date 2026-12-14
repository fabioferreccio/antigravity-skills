# skill-registry-audit

Consolidates `skill-auditor` and `repository-maintainer` into a unified skill for auditing individual Agent Skills and maintaining compliance across the `antigravity-skills` registry.

## Purpose

- **FAST Audit Mode**: 7-section technical, security, and token-efficiency audit of any `SKILL.md` package.
- **DEEP Master Mode**: 13-section architectural and comparative benchmark audit (`references/deep-master-framework.md`).
- **Registry Maintenance Mode**: Full repository governance, `pnpm run validate`, docs parity, and release readiness (`references/registry-maintenance.md`).

## Usage

- Run the deterministic inspector:
  ```bash
  node skills/skill-registry-audit/scripts/inspect-skill.mjs --path skills/<skill-name>
  ```
- Ask: *"Audit `skills/<name>`"* (FAST), *"Run a deep audit on `skills/<name>`"* (DEEP), or *"Audit the skills registry and propose a release"* (Registry Maintenance).

## Examples

- [Basic Skill Audit Usage](examples/basic-usage.md)
- [Full Repository Audit](examples/full-audit.md)

## Limitations

- Static inspection alone cannot prove runtime execution inside external host clients; run dynamic tests when available.
- Network research is disabled in FAST and Registry Maintenance modes.
