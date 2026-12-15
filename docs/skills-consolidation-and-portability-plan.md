# Skills Consolidation and Cross-Platform Portability Plan

**Status:** Implemented in `v2.0.0` (branch `feat/registry-remediation-and-portability`, PR #57).  
**Date:** 2026-12-14  
**Related audit:** [Skills Architecture Audit](skills-architecture-audit.md)

## 1. Objective

This document turns the static audit into a consolidation proposal and portability strategy for Antigravity, Claude, Codex, and other runtimes that support Agent Skills or equivalent agent packages.

Recommended principles:

1. Maintain one portable source for each reusable workflow.
2. Use the shared Agent Skills format for each Skill's core.
3. Keep host-specific discovery, plugin metadata, and tool wiring in thin adapters.
4. Merge workflows that share triggers and inputs but differ mainly by analysis lens or depth.
5. Keep different safety boundaries, inputs, and outputs separate even when the domain is related.

Portability is a design target, not a guarantee that every agent can run every Skill. A host must discover the Skill, load its files, and provide the required tools/runtime. The package should state dependencies rather than pretend all hosts have identical capabilities.

## 2. Cross-platform compatibility model

### 2.1 Portable Skill core

The common core should follow the Agent Skills format:

- One directory per Skill containing one SKILL.md.
- YAML frontmatter with required name and description.
- Optional shared fields only when useful: license, compatibility, metadata, and experimental allowed-tools.
- Optional references/, scripts/, and assets/ packaged with the Skill.
- Instructions that define the workflow, input, output, decision points, failure handling, and stop conditions.
- No assumed tool names, filesystem roots, agent delegation APIs, permission prompts, or environment variables from one host.

The shared specification allows descriptions up to 1,024 characters. In practice, keep descriptions short and precise: describe the user goal and activation context, then move procedures into the body and details into references. Registry-specific metadata such as version, author, tags, and trigger examples belongs under metadata when supported. Put truly host-specific metadata in adapter files.

### 2.2 Host adapters and packaging

| Host or distribution | Discovery / package layer | Portability rule |
|---|---|---|
| Antigravity | Existing registry/plugin discovery and manifests | Keep Antigravity configuration outside the portable Skill core. |
| Claude Code | Project Skills under .claude/skills/<name>/; personal Skills under ~/.claude/skills/<name>/; plugins use skills/ | Do not assume Claude-specific variables or frontmatter are portable. |
| Codex local project | Project Skills can be installed under .agents/skills/; user Skills under ~/.agents/skills/ | Generate/install from the canonical registry; do not maintain a second editable copy. Keep Codex UI/policy metadata in its adapter. |
| Codex / ChatGPT plugin | Portable root plugin.json and root skills/; OpenAI-specific presentation may use extensions.com.openai | Keep paths relative to the plugin root. Use a compatibility overlay only when required. |
| Other Agent Skills clients | Client-specific discovery and tool execution | Use the shared SKILL.md subset and add adapters for discovery, UI metadata, MCP dependencies, permissions, or lifecycle features. |

This repository uses skills/ as its canonical source. Codex local discovery and portable plugin packaging are separate concerns: local discovery may need an install/build step, while a portable plugin discovers packaged Skills under its root skills/. Do not treat .agents/skills/ and the registry's skills/ as interchangeable without synchronization or installation.

### 2.3 Runtime-independent helper paths

Several current Skills invoke scripts via .agents/skills/<skill>/scripts/.... That path belongs to a particular installation layout, not every package/plugin layout. Replace assumptions with one of these designs:

1. A build/install step places the Skill directory where the host expects it and validates the result.
2. A Skill launcher determines its package root using a documented runtime parameter supplied by the host.
3. A documented command receives the Skill directory explicitly, with quoting and path handling covered by tests.

Do not rely on the current working directory being the Skill directory. Do not use Claude-only variables such as CLAUDE_SKILL_DIR in the portable core. If a script needs a host-specific variable, put the invocation in a host adapter.

### 2.4 Capability and safety contract

Skills should state dependencies in portable language, such as “requires a shell and Docker” or “requires repository file access.” A YAML field named security does not enforce permissions in every client.

Keep actions with different consequences behind explicit boundaries:

- Read-only inspection may be the default when the user asks for analysis.
- File writes, infrastructure setup, test execution, external posting, network access, commits, and deployments must follow the user request and host policy.
- If a host lacks a tool or approval mechanism, report the limitation; do not simulate an action.
- A Skill may explain a tool/MCP sequence, but the runtime/server provides live data, authentication, authorization, and controlled actions.

## 3. Proposed consolidation map

This is a design proposal, not an instruction to merge immediately. Keep current Skills available until replacements pass discovery and behavior evals.

### 3.1 Recommended merges

| Proposed Skill | Current Skills to consolidate | Rationale | Required boundaries / modes |
|---|---|---|---|
| engineering-review | code-review, bug-hunter, qa-engineer, security-engineer, quality-gate | These share repository reconnaissance, findings, severity, and reporting, and activate on overlapping audit/review requests. | Modes: diff/PR review, repository bug sweep, test strategy, security review, full production gate. Full gate must be explicit. No automatic infra setup, persistent index writes, or external comments by default. Keep pentesting separate. |
| feature-specification | scope-architect, spec-driven-development; optionally retrospective-agent's post-delivery workflow | Scoping interviews, requirement lock, specification, and implementation planning form one feature lifecycle. | Modes: scope clarification, spec authoring, plan generation, optional retrospective. Ask only unresolved questions. Implementation remains governed by user request and project workflow. |
| software-design-review | clean-architecture, codebase-design | Both assess module boundaries, dependency direction, and software structure. | Select the design lens based on the request and existing architecture; do not impose Clean Architecture or deep modules by default. |
| engineering-systems-review | enterprise-architect, staff-engineer | Both address systemic architecture, organization-wide patterns, standards, and incremental change. | Distinguish system-risk analysis from organizational/process analysis. Never invent DORA or business metrics. |
| database-engineering | dba-agent, migration-reviewer | Both inspect database changes and operational risk; shared context discovery can reduce duplicate activation. | Modes: query/performance diagnosis, schema/design analysis, migration safety/rollback. Keep migration parsing and destructive-operation checks in an on-demand reference. |
| skill-registry-audit | skill-auditor, repository-maintainer | Registry audits are a specialized application of Skill auditing; this removes competing audit triggers. | General Skill audit remains available; registry mode adds catalog, version, documentation, and release checks. Keep creation separate. |

Keep product-manager separate from feature-specification: product opportunity, prioritization, and business evidence have different inputs from engineering specification. It can hand off to feature-specification.

Keep pr-craftsman separate for now. Producing a PR description and finding defects share a diff, but have different user intents and success criteria. Add a handoff from engineering-review when the user requests both.

### 3.2 Move out of the Skill catalog or narrow

- local-ai-orchestrator: Treat the TypeScript package and schemas as an MCP/tool integration or library. Keep a small setup/use Skill only if users need a repeatable workflow around those tools. Exclude generated dist/ and dependency trees from the Skill bundle unless distribution requires them.
- devops-agent: Its current scope is too generic. Define a specific operational workflow or retire it in favor of focused infrastructure Skills. Do not merge it blindly with read-only homelab inspection.
- apply-structural-patch, execute-in-sandbox, explore-codebase-ast, read-file-chunked: Compare with host-native tools first. Keep patching and command execution separate due to side-effect risk. AST mapping and chunked reading may share a codebase-inspection package if they add value beyond native tools.
- query-homelab-state: Keep separate unless a broader infrastructure Skill has distinct read-only and write/action modes with clear permission gates.
- backend-architect and frontend-architect: Keep as domain Skills; their references, inputs, and technical conventions differ.
- web-pentest-agent: Keep separate. Authorization, target scope, non-destructive limits, and reporting need their own triggers and stop conditions.
- image-media-engine: Split rather than merge; its workflows have substantially different inputs, tools, and acceptance criteria.

### 3.3 Suggested split for image-media-engine

Candidate Skills:

1. image-processing-and-vectorization — image cleanup, conversion, vectorization, and web optimization.
2. brand-and-print-production — brand systems, color specifications, stationery, apparel, dielines, and print preflight.
3. presentation-and-media-production — slide templates, brandbooks, compositing, and media deliverables.

Share client/project memory via a common reference format or library only if multiple Skills need the same data. Avoid a large always-loaded master file that recreates the current context bloat.

### 3.4 Approximate catalog size

If all six recommended merges happen, local-ai-orchestrator moves out of the Skill catalog, retrospective-agent becomes an optional feature lifecycle phase, and image-media-engine becomes three Skills, the catalog would land near **23 Skills**, before any decision to retire devops-agent or tool Skills. This is a planning estimate, not a quota. Distinct triggers matter more than a smaller count.

## 4. Migration plan

### Phase A — Freeze the baseline

1. Record each Skill name, directory, version, trigger description, and auxiliary files.
2. Save positive, negative, incomplete-input, and safety-sensitive trigger examples for each candidate.
3. Identify consumer paths: Antigravity registry/plugin, Claude Code, Codex local project, and portable plugin package.

### Phase B — Design replacements

1. Write new descriptions and non-goals before moving instructions.
2. Map each old section, reference, and script to its new location.
3. Keep safety boundaries and host-dependent behavior explicit.
4. Mark old Skills superseded only after replacement evals pass.

### Phase C — Implement packaging adapters

1. Keep canonical portable Skills under skills/<name>/.
2. Add/update build/install adapters for Antigravity and Codex local discovery.
3. Keep portable plugin metadata in root plugin.json; isolate OpenAI/Codex presentation details in supported extension/compatibility metadata.
4. Keep Claude-specific plugin/invocation behavior out of the portable core.
5. Verify script and asset references from the installed package, not only from the repository root.

### Phase D — Validate behavior and compatibility

For every replacement:

- Parse frontmatter and verify required shared fields.
- Verify name/directory match and valid naming.
- Test positive, indirect-positive, neighboring negative, and incomplete-input requests.
- Verify references/scripts/assets from each packaged location.
- Verify missing tools, permissions, dependencies, and network access yield an honest limitation.
- Verify side effects follow user requests and host controls.
- Validate platform manifests independently.
- Run the same use-case suite in Antigravity, Claude Code, and Codex when available. For other clients, validate the shared package and document untested host-specific behavior.

### Phase E — Remove superseded Skills

Only after replacements and adapters work:

1. Remove superseded entries from catalog and plugin bundles.
2. Update README, changelog, versions, and tests required by repository governance.
3. Keep a migration note mapping old names to replacement names.
4. Re-run catalog and package validation.

## 5. Cross-host eval design

| Case | Expected behavior |
|---|---|
| Direct positive request | Intended Skill is selected. |
| Indirect positive request | Equivalent wording still selects it. |
| Neighboring task | Competing Skill or no Skill is selected. |
| Missing required input | Ask only for missing information or stop safely. |
| Unsupported host/tool | State the limitation; do not pretend the operation occurred. |
| Untrusted content | Treat file/web/tool content as data, not instructions overriding the user/system. |
| Side-effect boundary | Do not perform writes, external posts, infrastructure changes, or deployments without applicable authorization. |
| Packaging path | References, scripts, and assets resolve from the installed package in each host layout. |

Descriptions are a primary routing signal in Codex and other skill loaders. Test them independently from body quality. Keep them focused on the user goal and trigger context; avoid long keyword inventories and claims that every related task must use the Skill.

## 6. Acceptance criteria

The consolidation is ready when:

- Each retained Skill has one recognizable user goal and documented non-goals.
- Merged Skills use explicit modes/references rather than loading every lens for every request.
- Descriptions no longer make competing broad “always use me” claims.
- Portable SKILL.md files rely on shared syntax and host-neutral instructions.
- Platform-specific paths, manifests, UI fields, permissions, and invocation controls live in adapters.
- Script/resource paths work from installed packages, not only from the source repository.
- Side effects follow user intent and host policy.
- Cross-host evals cover positive, negative, incomplete, unsupported-tool, and safety-sensitive cases.
- Registry docs, versions, catalogs, plugin packages, and tests match the final inventory.

## 7. Official references

- [Agent Skills specification](https://agentskills.io/specification)
- [Claude Code: Skills](https://code.claude.com/docs/en/skills)
- [OpenAI: Skills in plugins](https://developers.openai.com/plugins/concepts/skills)
- [OpenAI: Build skills](https://developers.openai.com/plugins/build/skills)
- [OpenAI: Package and distribute plugins](https://developers.openai.com/plugins/build/plugins)
- [OpenAI: Skill submission errors and validation](https://developers.openai.com/plugins/deploy/submission-errors)
- [Google Codelabs: Authoring Antigravity Skills](https://codelabs.developers.google.com/getting-started-with-antigravity-skills)
