# Registry Maintenance & Governance Checklist

Use this reference ONLY when auditing or maintaining the `antigravity-skills` registry repository (`Registry Maintenance` mode).

## 1. Full Repository Audit

1. **Run validation**: Execute `pnpm run validate` and analyze every pass/warning/failure.
2. **Check each skill** under `skills/` for:
   - Required directory layout (`SKILL.md`, `README.md`, `examples/`, `tests/`).
   - Valid portable YAML frontmatter (`name`, `description <= 1024`, optional `compatibility`, and `metadata: { version, author, tags, scope, security }`).
   - Matching `name` field and directory name (lowercase kebab-case).
   - No hardcoded `.agents/skills/` paths inside `SKILL.md`.
   - At least one example and one test case.
3. **Cross-reference catalog & manifests**: Compare `.agents/catalog.json`, `config/plugin-bundles.json`, `plugin.json`, `.antigravity-plugin/plugin.json`, `.claude-plugin/plugin.json`, and root `README.md`.

## 2. Documentation & Rule Violation Scan

1. Read `README.md` in `skills/*/` for purpose, usage, examples, limitations, and security notes.
2. Scan for violations of `.agents/rules/governance.md`:
   - **Security**: No hardcoded secrets, API keys, or credentials.
   - **Versioning**: SemVer compliance (`pnpm run validate:versions` / `--version-bump-required`).
   - **Commits**: Conventional Commits (`<type>(<scope>): <subject>`).

## 3. Release Proposal & Catalog Sync

1. Analyze changes since the last git tag (`git log <last-tag>..HEAD --oneline`).
2. Propose appropriate SemVer bump (`MAJOR`/`MINOR`/`PATCH`), draft `CHANGELOG.md` entries, and preview `pnpm run catalog:sync` + `pnpm run plugins:build` + `pnpm run plugins:build:chatgpt`.
3. **Approval Gate**: NEVER modify skills, commit, or create tags/releases without explicit user confirmation.

## 4. Audit Report Format

```markdown
# 🔍 Repository Audit Report

**Date**: [timestamp]
**Skills Scanned**: [count]
**Issues Found**: [count]

| Skill | Check | Status | Details |
|---|---|---|---|
| skill-name | Structure | 🟢 Pass | — |
| skill-name | Frontmatter | 🟡 Warning | Missing 'tags' field |
| skill-name | Version | 🔴 Critical | Invalid semver: "1.0" |

## Recommendations
1. [Specific concrete fix]
```
