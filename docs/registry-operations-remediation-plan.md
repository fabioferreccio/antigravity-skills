# Registry Operations and Governance Remediation Plan

**Status:** Implemented in `v2.0.0` (branch `feat/registry-remediation-and-portability`, PR #57).  
**Baseline date:** 2026-12-14  
**Related plans:** [Skills Architecture Audit](skills-architecture-audit.md) and [Skills Consolidation and Cross-Platform Portability Plan](skills-consolidation-and-portability-plan.md).

## 1. Purpose and relationship to the other plans

This document coordinates repository-level improvements with the two ongoing Skill workstreams.

- The **Skills Architecture Audit** evaluates individual Skill design, triggering, context cost, determinism, safety, and maturity.
- The **Skills Consolidation and Cross-Platform Portability Plan** defines the proposed future Skill inventory and the portable core/host-adapter strategy.
- This **Registry Operations and Governance Remediation Plan** covers the repository around those Skills: source of truth, installation, catalog generation, bundles, manifests, versioning, validation, documentation, CI, and releases.

Use the consolidation plan as the authority for future names and Skill membership. Use this document for operationalizing the approved inventory. Do not finalize counts, bundle membership, or release artifacts while the consolidation map is still changing.

The baseline repository audit recorded 32 Skills and a passing npm run validate result of 499 checks, zero warnings, and zero failures. This verifies only the checks implemented by the validator; it does not prove runtime behavior in Antigravity, Claude, or Codex, nor does it execute each Skill's Markdown evals.

## 2. Current operating model

### Source and generated artifacts

- Canonical Skill source: skills/
- Antigravity workspace discovery: .agents/skills.json maps discovery to the source directory.
- Generated Skill catalog: .agents/catalog.json
- Thematic plugin membership: config/plugin-bundles.json
- Plugin metadata: .antigravity-plugin/, .claude-plugin/, and root plugin.json
- CLI and automation: cli/, scripts/, and .github/workflows/

The system has multiple distribution targets, but counts, descriptions, versions, and some bundle metadata are maintained in multiple places. They can drift while the current validator still passes.

### Installation and distribution paths

The repository currently has separate flows:

1. CLI Skill installation for Antigravity and Claude Code.
2. Plugin bundle build and installation for Antigravity and Claude Code.
3. ChatGPT/Codex plugin ZIP packaging from root plugin.json and skills/.
4. No Codex local Skill installation target is exposed by the CLI.

These paths should not be treated as equivalent. Passing one package validator does not demonstrate that all target clients discover or execute the same Skill.

### Version and release model

- Each Skill has a version in SKILL.md frontmatter.
- package.json carries the registry version.
- Plugin manifests mirror the registry version.
- The generated catalog records registry and Skill versions.
- Tags matching vX.Y.Z trigger validation and GitHub release bundle generation.
- The npm publish job in release.yml is currently disabled; active releases are GitHub-based.

Document which version is controlled by each command and artifact.

## 3. Operational findings to resolve

| Priority | Finding | Impact |
|---|---|---|
| P1 | Stale Skill counts | README, architecture docs, plugin descriptions, bundle metadata, and build comments still say 31 while the registry contains 32. Current validation does not catch every prose/count discrepancy. |
| P1 | Implicit postinstall mutation | A local CLI installation can edit the consuming project's package.json and add a postinstall command that invokes npx against the remote GitHub registry. This affects future dependency installations. The README describes it, but the CLI makes it default unless no-save is used. |
| P1 | Requested Skill versions are not resolved | The installer accepts name@version but only has the current catalog entry. If the requested version differs, it warns and installs the available current version. Version ranges in antigravity.skills are not reproducible historical pins. |
| P1 | Package-manager ambiguity | Repository instructions identify pnpm, while both npm and pnpm lockfiles exist and CI/docs use npm. Different package managers can resolve dependencies differently. |
| P1 | Codex support is split | ChatGPT/Codex plugin packaging exists, but local Codex Skill installation is not a CLI target. Documentation must distinguish plugin support from local project Skill installation. |
| P2 | Copy-over updates can retain removed files | Skill install/update copies over an existing directory without exact synchronization, so files removed in a new version may remain. Plugin bundle building has explicit cleaning behavior; Skill updates do not. |
| P2 | Governance exceeds automated enforcement | Rules call for security metadata, third-person descriptions, Changelog updates, and complete docs. The validator checks only a subset of those requirements. |
| P2 | Skill eval files are not necessarily executed tests | Many per-Skill test files are Markdown/YAML eval definitions. Root npm test runs CLI/repository tests, not all Skill eval suites. |
| P2 | Skill creation guide has stale paths | docs/creating-skills.md refers to a scaffold-skill.js path and an .agents/skills destination that do not match the current scaffolder/source layout. |
| P2 | Changelog enforcement depends on PR labels | CI checks the Changelog only for PRs with specific labels, so missing labels can bypass the documented requirement. |
| P3 | Comments and paths drift | Some comments describe an Antigravity global path differently from the configured CLI path. This creates support and maintenance confusion. |

Relevant implementation files: ../cli/commands/install.js, ../cli/commands/update.js, ../scripts/validate.js, ../scripts/sync-catalog.js, ../scripts/build-plugin-bundles.js, ../scripts/build-chatgpt-plugin.js, ../config/plugin-bundles.json, ../package.json, ../README.md, and ../.github/workflows/.

## 4. Coordinated implementation sequence

### Gate 0 — Preserve the baseline

Before renaming, merging, splitting, or deleting Skills:

1. Record current names, versions, directories, references, scripts, README entries, and bundle membership.
2. Keep the two existing audit plans as design inputs.
3. Do not regenerate final counts or release bundles while the Skill inventory is changing.
4. Mark canonical source files versus generated artifacts.

**Exit criteria:** the current inventory and all references can be cross-checked or regenerated.

### Gate 1 — Approve the future Skill map

Apply the decisions in the consolidation and portability plan:

1. Select merge, retain, split, and retire actions.
2. Assign final names and owners.
3. Identify old names that need migration aliases or deprecation notes.
4. Decide whether Codex local installation is in scope, in addition to Codex plugin packaging.

Do not change final catalog, bundles, or install behavior until this map is stable.

**Exit criteria:** one approved mapping from current Skills to resulting Skills and distribution targets.

### Gate 2 — Define portable core and host adapters

1. Keep portable SKILL.md content independent of platform-specific paths, environment variables, and tool names.
2. Put host-specific discovery and UI metadata in adapters/manifests.
3. Define the source-to-target mapping for Antigravity, Claude Code, Codex local projects, Codex/ChatGPT plugins, and other supported clients.
4. State required runtime capabilities and behavior when a tool is unavailable.
5. Resolve helper paths relative to the installed Skill package, not the repository root.

**Exit criteria:** a compatibility matrix identifies supported and untested clients; helper paths resolve after installation.

### Gate 3 — Establish one package-management contract

Choose npm or pnpm, then:

1. Keep one lockfile.
2. Align package scripts, repository instructions, contributor docs, and CI.
3. Document supported Node.js versions.
4. State whether distribution uses GitHub releases, npm, plugin marketplaces, or a combination.
5. If npm publishing is not intended, remove or clarify dormant publishing scaffolding and statements that imply an active npm release.

**Repository-owner decisions:** package manager and whether public npm publishing is an active requirement.

**Exit criteria:** CI and contributor instructions use the same package manager and lockfile.

### Gate 4 — Derive catalog and plugin metadata from the approved map

1. Make catalog generation the source for Skill counts and current Skill versions.
2. Remove hardcoded counts from plugin descriptions, architecture docs, and builder comments, or generate them from catalog data.
3. Keep only intentional thematic membership in config/plugin-bundles.json.
4. Validate bundle references and coverage according to the approved membership policy.
5. Validate root, Antigravity, Claude marketplace, and Codex/ChatGPT manifests independently.
6. Validate plugin/registry version consistency.
7. Generate artifacts only after the future Skill map is approved.

**Exit criteria:** adding/removing a Skill cannot leave stale counts or invalid references undetected.

### Gate 5 — Make CLI installation predictable and reproducible

1. Make package.json and postinstall changes opt-in; show the exact changes and command.
2. Define version semantics: support immutable version selection, or clearly install only the current version and stop presenting ranges as pins.
3. Define exact update behavior. Preserve local user files only under an explicit policy.
4. Stage and validate a package before replacing an installed Skill.
5. Specify force, collision, rollback, and removed-file behavior.
6. Add client adapters from the portability plan, including Codex local support only if approved.
7. Make doctor inspect all supported paths and version sources.

**Exit criteria:** install/update reports the installed source/version, has no undocumented side effects, and handles removed or failed files consistently.

### Gate 6 — Align governance, validation, and evals

Separate validation into clear layers:

- **Portable-format validation:** YAML, shared required fields, valid names, non-empty body, resource paths, and compatibility-sensitive frontmatter.
- **Registry-policy validation:** README/examples/eval files, Skill SemVer, Changelog policy, style requirements, and registry metadata.
- **Packaging validation:** plugin schemas, bundle membership, installation paths, and archive contents.
- **Behavior evals:** positive trigger, false positive, incomplete input, missing tool, untrusted content, and side-effect boundary cases.

Distinguish documentation-only eval definitions from executable automated tests. Record which host/version combinations were actually evaluated.

**Exit criteria:** CI states which layer passed and does not infer runtime behavior from structural validation alone.

### Gate 7 — Correct docs and release process

After the source layout and install flows stabilize:

1. Update README, CONTRIBUTING, architecture and Skill-creation docs, AGENTS/context guidance, and templates from the chosen conventions.
2. Document install paths and side effects for each target.
3. Document whether versions are immutable, how updates resolve, and which release artifacts are published.
4. Remove obsolete paths and commands.
5. Enforce Changelog requirements independently of optional PR labels.
6. Generate release notes and bundles from the same validated catalog snapshot.
7. Release only after all supported packages pass schema and smoke/eval gates.

**Exit criteria:** contributors can create, validate, install, update, and release Skills using one consistent documented workflow.

## 5. Decisions to record

Before implementing the installer/release changes, record:

- Official package manager: npm or pnpm.
- Release targets: GitHub release, npm, plugin marketplace, or selected combination.
- Codex support level: local CLI installation, plugin package, or both.
- Version contract: immutable historic versions or current-only registry install.
- Postinstall policy: disabled by default or explicit opt-in.
- Update policy for files users add locally.
- Supported host matrix and which combinations receive automated evals.
- Whether each Skill requires executable tests or structured Markdown evals are documentation only.

## 6. Risks and controls

| Risk | Control |
|---|---|
| Consolidation changes names and breaks existing installs | Keep an old-to-new migration map and deprecate names before removal when feasible. |
| Generated copies drift from source | Maintain one canonical source and generate client layouts from it. |
| Remote postinstall runs changed code later | Make postinstall opt-in and pin the source/version or use a verified release. |
| Update leaves mixed versions or stale files | Stage, validate, then replace with safe rollback. |
| Host adapters increase maintenance | Support only clients with documented discovery and repeatable validation; mark others experimental. |
| Validation becomes too rigid | Separate shared-format rules from registry policy and host-specific rules. |
| A merged Skill becomes overloaded | Use explicit modes and conditional references; retain separate Skills when triggers, risk, or success criteria differ. |

## 7. Definition of done

The operational remediation is complete when:

- The approved Skill map is consistent across source, catalog, bundles, manifests, and docs.
- Portable Skill content is separate from host adapters.
- Install/update semantics and supported clients are explicit and evaluated.
- Requested versions behave as documented.
- Package manager, lockfile, CI, contributor steps, and release process agree.
- Governance requirements are automated or clearly marked review-only.
- Test/eval claims accurately describe what ran and on which hosts.
- Documented commands and paths resolve in the repository.
- Releases are reproducible from canonical sources without stale counts or hand-edited generated metadata.

## 8. Related references

- [Skills Architecture Audit](skills-architecture-audit.md)
- [Skills Consolidation and Cross-Platform Portability Plan](skills-consolidation-and-portability-plan.md)
- [Repository governance](../.agents/rules/governance.md)
- [Repository architecture](architecture.md)
- [Contribution guide](../CONTRIBUTING.md)
- [CLI entry point](../cli/index.js)
- [Validation suite](../scripts/validate.js)
