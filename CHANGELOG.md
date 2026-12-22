# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- **`delivery-manager` (v1.0.0)**: New delivery & flow specialist skill grounded in *Actionable Agile Metrics* (Vacanti), *Kanban* (Anderson), *Accelerate* (DORA), *Scrum* (Sutherland), *PMBOK 7*, and *The Mythical Man-Month* (Brooks).
- **`engineering-manager` (v1.0.0)**: New engineering leadership & org-systems skill grounded in *The Manager's Path* (Fournier), *An Elegant Puzzle* (Larson), and *Empowered* (Cagan & Jones).
- **`ai-engineer` (v1.0.0)**: New end-to-end AI/ML systems engineering skill (RAG, evals, fine-tuning vs. prompting, guardrails, drift) grounded in *AI Engineering* & *Designing ML Systems* (Chip Huyen) and *Hands-On Machine Learning* (Géron), complementing `prompt-engineering`.

### Changed
- **Bibliographic Specialist Upgrade (10 Existing Skills)**:
  - `backend-architect` (v1.4.0): Added `references/distributed-and-integration-patterns.md` covering **Saga Pattern** (Orchestration vs. Choreography), **Temporal** durable execution, DDIA, DDD, PoEAA, EIP, and Building Microservices.
  - `engineering-systems-review` (v1.2.0): Added `references/architecture-fitness-and-capacity.md` (*Architectural Fitness Functions*, *Back-of-the-Envelope Capacity Estimation*, DDIA, and Saga/Temporal evaluation).
  - `database-engineering` (v1.2.0): Added `references/ddia-storage-and-isolation.md` (B-Tree vs. LSM-Tree, isolation levels, Write Skew / Lost Updates, Outbox & replication lag).
  - `software-design-review` (v1.2.0): Added PoEAA & Pragmatic heuristics (*Domain Model vs. Transaction Script*, *Law of Demeter*, *Tell Don't Ask*, *Orthogonality*).
  - `frontend-architect` (v1.4.0): Added `references/design-system-and-ui-craft.md` (*Atomic Design*, *Design Systems*, *Expressive Design Systems*, *Refactoring UI*, *YDKJS Yet*, *Learning React*).
  - `product-design-ux` (v1.2.0): Added `references/usability-and-grid-heuristics.md` (*Don't Make Me Think*, *The Design of Everyday Things*, *Grid Systems*).
  - `feature-specification` (v1.3.0): Added flow predictability (*Actionable Agile Metrics*), *Brooks's Law / Conceptual Integrity*, and *PMBOK 7* tailoring.
  - `devops-agent` (v1.2.0): Integrated *Accelerate* DORA 4 Metrics evaluation gate.
  - `prompt-engineering` (v1.4.0): Added *AI Engineering* Evaluation-Driven Prompting and explicit boundary delegating full AI/ML system architecture to `ai-engineer`.
  - `product-manager` (v2.0.0): Enriched discovery with Opportunity Solution Tree (Torres), 4 Product Risks (Cagan), and PMF Pyramid (Olsen).
- **`product-manager` (v2.0.0)**: Major upgrade adding active **Field Research / Market Discovery** (`network: true` + `web_search` with untrusted-data boundary), **Impact-First & Matt LeMay Pragmatism** (`Goals → Bets → Work`, Riskiest Assumption Test / RAT, 1-Page Bet Brief, constructive trade-off framing, explicit Context Loading Graph, and verifiable Phase Exit Gates), deep **Product Thinking & Behavior Specification** (`references/product-thinking-and-discovery.md`), **Vertical Value Slicing & Scope Discipline**, and strict **SemVer + Release Lifecycle Governance** (`0.x.y`, `X.0.0`, `X.Y.0`, `X.Y.Z` + `alpha`/`beta`/`rc`/Official GA in `references/semver-and-value-slicing.md`).
- **`prompt-engineering` (v1.3.0)**: Added universal **Hybrid Pre-Prompt Refiner** mode (fast-track execution for clear requests, preview-and-confirm for complex/ambiguous requests) and expanded the modular Progressive Disclosure knowledge base with 2024–2026 techniques (`references/techniques.md`: Reasoning-Model Goal-First, CoVe, CoD, Self-Refine, Meta-Prompting, ReAct, Structured Outputs; new `references/context-and-model-guides.md`: Context Engineering, Prompt Caching, Lost-in-the-Middle, updated OpenAI/Claude/Gemini guides, and Prompt Injection hardening).

## [2.2.0] - 2026-12-19

### Added
- **`bug-diagnosis` (v1.0.0)**: New phase-gated, feedback-loop-first debugging & performance regression skill (10-step reproduction ladder, one-cut minimization, 3–5 falsifiable ranked hypotheses, tagged `[DEBUG-*]` instrumentation, correct-seam regression gate, and secret redaction).
- **`session-handoff` (v1.0.0)**: New ephemeral OS-temp handoff brief generator (timestamped, secret-redacted, zero-duplication, with temporal decay warnings and suggested skills) plus a 5-step Phase-Boundary Context Hygiene decision tree (`Continue → Clear → Handoff → Subagent → Compact`).
- **`issue-triage` (v1.0.0)**: New incoming issue & external PR triage skill with a 5-state machine, domain-concept redundancy checks, `.out-of-scope/` institutional memory, claim verification, and durable path-free Agent Briefs.
- **`interactive-tutor` (v1.0.0)**: New stateful multi-session interactive tutoring skill with `MISSION.md`, verified `RESOURCES.md`, ZPD `learning-records/`, single-win interactive HTML lessons, and retrieval-practice quizzes.
- **`docs-architecture` (v1.0.0)**: New docs-as-code information architecture skill enforcing single-home `Quick start` / `Learn` (acyclic, zero forward mentions) / `Guides` / `Reference` structure and 5 deterministic CI verification checks.

### Changed
- **Categorized `README.md` Catalog (`scripts/sync-catalog.js`)**: Reorganized the auto-generated Available Skills section into 6 thematic categories (Scoping & Productivity, Backend & Architecture, Quality & Debugging, Frontend & Media, DevOps & Governance, Local AI & Token Optimization) with compact tag previews.
- **Wave 1 (Meta-Skills & Governance)**:
  - `skill-creator` (v3.4.0): Added invocation-mode selection (`disable-model-invocation: true`), Context-Pointer discipline, checkable step completion criteria, positive-first phrasing, and Frontier-Round discovery.
  - `skill-registry-audit` (v1.2.0): Added Context-Pointer synonym bloat, no-op/environment-cache detection, and premature-completion risk checks to Pillars 1–3.
  - `prompt-engineering` (v1.2.0): Added leading-word refactoring, anti-negation, Two-Load Budget (*Context Load* vs. *Cognitive Load*), and context-boundary splitting against premature completion.
  - `ai-onboarding` (v1.2.0): Added Environment-as-SSOT pruning, positive-first `Trigger → Must → Never → Verify` pairing, and "Prove the Rules Bite" (*pass → fail → pass*) verification.
- **Wave 2 (Core Engineering Lifecycle)**:
  - `feature-specification` (v1.2.0): Added Frontier-Round interviewing + subagent fact-finding, No-Interview Synthesis fast-path, Expand–Contract slicing, volatile-path guardrail, Mechanical-vs-Judgement retrospective + 7-category environment audit, async stakeholder questionnaire, and automation spec vocabulary.
  - `engineering-review` (v1.3.0): Added fail-fast pre-flight diff + untracked check, isolated parallel Two-Axis review (Standards vs. Spec-Conformance), overridable 12-smell baseline, and Mock Drift / Side-Channel Verification checks.
  - `software-design-review` (v1.1.0): Added git-hotspot YAGNI scoping, 4-Tier Dependency Matrix, Deletion Test, Seam Cardinality Rule, Rejected Framings, Replace-Don't-Layer testing, and optional "Design It Twice" parallel subagent exploration.
  - `pr-craftsman` (v1.2.0): Added Smallest-Clear-View visual palette (conceptual `diff` blocks + Mermaid) and tiered Before/After Evidence replacing static checkboxes.
- **Wave 3 (Domain, Architecture, UX & QA)**:
  - `backend-architect` (v1.3.0) & `frontend-architect` (v1.3.0): Added pre-agreed seams, vertical tracer-bullet slicing (banning horizontal slicing), Mock Drift guard (including MSW), SDK-style ports, Replace-Don't-Layer testing, and inline `GLOSSARY.md` maintenance.
  - `product-design-ux` (v1.1.0): Split prototyping into UI Branch (`?variant=` in-place structural variants + prod-hidden keyboard switcher) and Logic Branch (single-file zero-dep HTML reducer demo) + unmerged `prototype/<name>` archival.
  - `qa-exploratory-testing` (v1.2.0): Added flake-rate escalation + minimization in `e2e-triage` and structured HITL `KEY=VALUE` loop fallback.
  - `engineering-systems-review` (v1.1.0), `product-manager` (v1.4.0), `devops-agent` (v1.1.0), and `database-engineering` (v1.1.0): Added 3-Part ADR Gate, Fog-of-War vs. Out-of-Scope distinction, deterministic pre-execution safety hooks, and differential baseline measurement.

## [2.1.1] - 2026-12-18

### Changed
- **`engineering-review` (v1.2.0)**: Added stacked-PR real-base diff scoping, `HEAD`-verified deletion/count discipline (no false removals from re-indentation or truncated outputs), and anti-verbose-comment checks.
- **`qa-exploratory-testing` (v1.1.0)**: Added Empathetic Usage & Misuse Scenarios (3-scenario pressure test covering stressed operators, degraded environments, and intentional misuse) to `references/heuristics-catalog.md`.
- **`product-manager` (v1.3.0)**: Added Regression Guardrails ("What Must Not Break" + Rule-to-Story traceability + `READY/BLOCKED` status) to `references/codebase-recon-and-handoff.md` and new `Release & Launch Docs` mode (`references/release-and-launch-docs.md`) for Release Notes, Product Manuals, Support FAQs, and Launch Announcements.

## [2.1.0] - 2026-12-18

### Added
- **`qa-exploratory-testing` (v1.0.0)**: New agnostic QA skill providing on-demand exploratory testing heuristics (`references/heuristics-catalog.md`), Impact × Likelihood risk matrices and formal test design techniques (`references/risk-and-techniques.md`), and E2E failure root-cause triage + design-to-code visual auditing (`references/e2e-and-visual-triage.md`), with structured `tests/routing.json` evals and strict anti-hallucination guardrails.
- **`product-design-ux` (v1.0.0)**: New agnostic Product Design & UX skill covering CSD Matrix & UX discovery, 2–3 competing UX ideation paths with trade-offs, navigable code prototyping with scenario switcher and honest real-vs-simulated handoff, and evidence-backed user research synthesis — driven by 1-by-1 investigative `ask_question` decision-tree interviews.

### Changed
- **`frontend-architect` (v1.2.0)**: Expanded `references/testing-tdd.md` with MSW integration testing (async UI states), Playwright E2E + axe-core + design-to-code visual audit checklists, and frontend exploratory heuristics.
- **`backend-architect` (v1.2.0)**: Added API contract/authorization, aggregate state-transition, concurrency/idempotency, cardinality/pagination, and contract-coverage mapping heuristics to `references/testing-strategy.md`.
- **`engineering-review` (v1.1.0)**: Added Impact × Likelihood risk prioritization, formal test design techniques, and E2E failure root-cause triage to `references/test-strategies.md`, plus explicit untrusted-data boundaries and capped retry guardrails in `SKILL.md`.
- **`pr-craftsman` (v1.1.0)**: Added modified-file vs. test-file coverage cross-check in Phase 2 to flag untested changed surfaces in PR descriptions.
- **`feature-specification` (v1.1.0)**: Added `references/clarity-breakdown-and-delta.md` (8-dimension clarity & scope-cutting audit, 1-task = 1-PR engineering breakdown with transcript noise cleaning, conditional end-to-end solution blueprint, and surgical delta refinement mode) and standardized investigative 1-by-1 `ask_question` decision-tree interviews.
- **`product-manager` (v1.2.0)**: Added `references/bet-size-and-refinement.md` (Small/Medium/Large bet-size calibration, Socratic 1-by-1 `ask_question` investigative protocol, Delta/Refinement mode preserving stable IDs, and INVEST/traceability gate) plus untrusted-data boundaries.
- **`skill-creator` (v3.3.0)** & **`skill-registry-audit` (v1.1.0)**: Standardized `tests/routing.json` trigger/mode assertions, untrusted external data boundaries, and explicit anti-hallucination (`not provided`) requirements.

## [2.0.0] - 2026-12-15

### Breaking / Consolidation (Wave 4B)
- **Consolidated 16 Overlapping Skills into 6 Modular Suites (24 skills total)**:
  - `skill-registry-audit` (v1.0.0) ← `skill-auditor` + `repository-maintainer` (includes `scripts/inspect-skill.mjs` with multiline scalar support, FAST/DEEP audit modes, and registry governance checklist).
  - `database-engineering` (v1.0.0) ← `dba-agent` + `migration-reviewer` (query/schema performance + zero-downtime migration safety & rollback advisory).
  - `software-design-review` (v1.0.0) ← `clean-architecture` + `codebase-design` (dependency direction + Deep Modules refactoring).
  - `engineering-systems-review` (v1.0.0) ← `enterprise-architect` + `staff-engineer` (ADRs/systemic risks + cross-team standards, strictly forbidding fabricated DORA metrics).
  - `feature-specification` (v1.0.0) ← `scope-architect` + `spec-driven-development` + `retrospective-agent` (silent recon, proportional discovery, `*.spec.md`/`*.plan.md`, opt-in retrospective).
  - `engineering-review` (v1.0.0) ← `code-review` + `bug-hunter` + `qa-engineer` + `security-engineer` + `quality-gate` (proportional modes: `diff-review`, `bug-sweep`, `qa-strategy`, `security-audit`, opt-in `release-gate`).
- **Opt-In `package.json` & `postinstall` CLI Behavior**: `antigravity install` no longer mutates `package.json` or injects `postinstall` by default (`--save` and `--setup-postinstall` are now explicit opt-in flags).

### Added
- **Zero-Maintenance Multi-Client Sync (`pnpm run catalog:sync`)**: Automatically synchronizes `.agents/catalog.json`, `.antigravity-plugin/plugin.json`, `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, root `plugin.json` (ChatGPT/Codex), and `README.md` (`BUNDLES-TABLE` and `SKILLS-TABLE` marker blocks).
- **Codex CLI Support (`--codex`)**: Added `codex` client target to `cli/commands/install.js` (`.agents/skills/<name>` workspace and `~/.agents/skills/<name>` global), target-path deduplication across `--all-clients`, and expanded `cli/commands/doctor.js` diagnostics.
- **Git-Tag Historical Version Resolution**: `antigravity install <skill>@<version>` now resolves and extracts historical skill snapshots from repository git tags (`resolveSkillFromGitTag`) instead of silently substituting the current version.
- **Shared Frontmatter Parser & Strict Repository Guards**: Added `scripts/lib/frontmatter.js` and hardened `scripts/validate.js` to enforce portable top-level frontmatter (`metadata:`), `<= 200` SKILL.md lines, `<= 200` char descriptions with explicit negative boundaries, zero unreferenced auxiliary files, zero hardcoded `.agents/skills/` paths, `pnpm`-only lockfile hygiene, full Claude/Antigravity/Codex manifest parity, and single-step SemVer bump enforcement.
- **Split `image-media-engine` into Three Cohesive Skills**:
  - `image-processing-and-vectorization` (v1.0.0), `brand-and-print-production` (v1.0.0), and `presentation-and-media-production` (v1.0.0).

### Changed
- **`ai-onboarding` (v1.1.0)**: Upgraded with Forensic Legacy Reconnaissance (vertical-slice sampling, git archaeology, CI/command verification, legacy landmines) and Enforceable AI Guardrails (`references/enforceable-guards-and-rules.md`, `AGENTS.template.md` Mandatory Execution Contract, Trigger→Must→Never→Verify + `WRONG vs RIGHT` rule templates), reduced `SKILL.md` to 70 lines with zero unreferenced files.
- **24/24 Skill Audit & Normalized SemVer**:
  - Modularized `web-pentest-agent` (v1.1.0, `references/pentest-phases.md`), upgraded `execute-in-sandbox` (v1.1.0) and `skill-creator` (v3.2.0, portable `metadata:` template & `scaffold-skill.mjs`), and polished all remaining retained skills so **24/24 skills** pass `inspect-skill.mjs` (`<= 200` lines, `<= 200` char descriptions, explicit negative boundaries, `0` unreferenced files) with clean single-step SemVer increments relative to `origin/main`.
- **Package Manager & GitHub Releases Standardization**: Standardized on `pnpm` (`packageManager`, removed root and `skills/local-ai-orchestrator/` `package-lock.json` files), aligned `.github/workflows/*`, `.agents/*`, `CLAUDE.md`, `CONTRIBUTING.md`, `README.md`, and `.github/PULL_REQUEST_TEMPLATE.md` to `pnpm`, configured GitHub Releases-only distribution (including ChatGPT/Codex ZIP), and enforced `CHANGELOG.md` updates whenever `skills/` changes.
- **Predictable Clean Updates & Manifest Sync**: Filtered `node_modules`/`.git` during skill copies, upgraded `cli/commands/update.js` with temp-staged validation, clean replacement (removing stale files), and backup rollback, and removed stale hardcoded `"31"` skill counts everywhere.

### Changed (Previous)
- **`skill-creator` (bumped to v3.1.0)**: Added a Pre-Delivery Audit Gate to Phase 5 — always runs `skill-auditor`'s deterministic `inspect-skill.mjs` (line/byte limits, description length, negative boundary, unreferenced files) and, for Level 3+ skills, delegates a FAST `skill-auditor` audit to an isolated subagent (avoids author bias), fixing P0/P1 findings within the existing retry caps.

### Added
- **`skill-auditor` (v2.0.0)**: Dual-mode (FAST 7-section + on-demand DEEP Master Edition 13-section & 12-question framework) technical, architectural, security, and token-efficiency auditor for Agent Skills, featuring an inline Context Loading Graph, deterministic `scripts/inspect-skill.mjs` inventory inspector, and optional comparative market benchmarking.

### Changed
- **`skill-creator` (bumped to v3.0.0)**: Refactored for token efficiency, deterministic scaffolding, and adaptive discovery:
  - Replaced the fixed 5-question discovery cap with an adaptive `/grill-me`-style 1-by-1 decision-tree interview (with `(Recommended)` options and silent codebase exploration).
  - Consolidated 14 redundant files (`agents/`, `graph/`, and 4 old `references/`) into 2 lean on-demand references (`references/architecture-and-levels.md` and `references/conventions-and-safety.md`) and removed dead file `graph/ontology.yaml`.
  - Added deterministic Node.js scaffolding script (`scripts/scaffold-skill.mjs`).
  - Fixed registry path drift (`.agents/skills/` → `skills/`), added negative triggering boundaries (`< 200 chars` description), capped retry loops (`max 2`), added prompt-injection Trust Boundaries, and aligned Phase 6 with root `README.md` and Conventional Commit scope governance.

## [1.3.1] - 2026-12-08

### Added
- **Native Antigravity Plugin Architecture (`ferreccio-engineering-suite` v1.3.0 + Automated Thematic Sub-Bundles)**:
  - Packaged repository root as a native Antigravity Plugin (`.antigravity-plugin/plugin.json` + 1:1 vector `assets/logo.svg` + root `skills/` directory) installable directly via `agy plugin install https://github.com/fabioferreccio/antigravity-skills` and compliant with Antigravity Partner Marketplace validation rules.
  - Added `.agents/skills.json` workspace redirection so contributors enjoy native workspace discovery with zero file duplication.
  - Added declarative thematic bundle engine (`config/plugin-bundles.json` + `scripts/build-plugin-bundles.js` / `npm run plugins:build`) generating 6 standalone domain sub-plugins (`ferreccio-scoping-sdd`, `ferreccio-backend-data`, `ferreccio-quality-security`, `ferreccio-frontend-media`, `ferreccio-devops-governance`, `ferreccio-local-mcp`) and automated GitHub Release `.zip` assets.
  - Added `antigravity plugin list | install | build` CLI commands (`cli/commands/plugin.js`) supporting `--claude`, `--all-clients`, `--workspace`, and in-place `--force` updates, plus dual `.claude-plugin/plugin.json` manifest and `--plugin` governance checks in `scripts/validate.js`.
- **New Supreme Skills**:
  - `scope-architect` (v1.0.0) — Autonomous scoping, decision-tree client interviewer, and multi-agent execution planner & orchestrator. Performs silent Phase 0 codebase reconnaissance, adaptive 1-by-1 questioning (bridging non-technical end-clients and technical leads with `(Recommended)` options), locks deterministic Zero-Ambiguity Scope Contracts (`docs/plans/<slug>-scope.md`), compiles Master Multi-Agent Execution Plans (`docs/plans/<slug>-plan.md` + interactive session plan artifact) with conflict-free parallel wave file boundaries, Mermaid architecture diagrams, and One-Way/Two-Way Door risk classification, and orchestrates checkpointed step-by-step delivery with zero reliance on external slash commands or pre-configured skills.
  - `backend-architect` (v1.1.0) — Supreme Backend Architecture & Engineering Skill. Expert cognitive system specializing in NestJS, Clean Architecture, Domain-Driven Design (DDD), adaptive 1-by-1 pre-plan decision-tree discovery, conflict-free Multi-Agent Layer Wave topology (Domain → Parallel Use Cases / Adapters / Presentation → IoC & Testcontainers QA), pure unit testing without framework overhead, integration tests with Testcontainers, decoupled Inversion of Control via Symbol injection tokens, distributed reliability patterns (Transactional Outbox, Result Pattern, Idempotency), Redis caching & BullMQ queues with DLQ, end-to-end OpenTelemetry & Pino observability with universal data masking (LGPD, GDPR, PCI DSS), high availability (Terminus health, graceful shutdown, Redis-backed Throttler), Monorepos (Turborepo/Nx change-based deploy, dependency-cruiser), AI context awareness with `ai-onboarding` delegation, and strict plan-first interactive user validation.
- **Ecosystem Bundles & Dependency Matrix in README**: Comprehensive documentation of skill synergy, required vs. optional companion skills, and one-liner bundled installation commands for enterprise engineering suites.
- **Enhanced `code-review` Companion Documentation**: Detailed guide in `code-review/README.md` explaining how companion skills (`codebase-design`, `clean-architecture`, `dba-agent`, `security-engineer`, `qa-engineer`, `pr-craftsman`) enrich reviews.

### Changed
- **`code-review` (bumped to v1.4.1) & 24KB Plugin Body Guard**: Extracted verbatim Phase 6 report templates and Phase 7 posting details into `skills/code-review/references/output-and-posting-templates.md`, reducing `SKILL.md` body from 27,940 B to ~11,500 B so 100% of the kernel loads without truncation in the Antigravity Plugin runtime, and added a 24,000-byte `SKILL.md` body limit assertion to `scripts/validate.js`.
- **Audited Skills Upgraded with Silent Recon, 1-by-1 Decision-Tree Interviews & Multi-Agent Wave Division**:
  - `spec-driven-development` (bumped to **v1.2.0**): Added Phase 0.5 silent codebase reconnaissance + 1-by-1 decision-tree stakeholder interviews (`references/discovery-and-agent-waves.md`), and upgraded Phases 2–4 (`*.plan.md` & `*.tasks.md`) with Conflict-Free Multi-Agent Execution Waves (disjoint exclusive write file globs + single-agent runtime fallback).
  - `product-manager` (bumped to **v1.1.0**): Added Phase 0 codebase feasibility reconnaissance to ground RICE/WSJF Effort & Confidence in real repository inspection, 1-by-1 stakeholder discovery with `(Recommended)` options, and a new `Engineering & Multi-Agent Handoff` execution mode (`references/codebase-recon-and-handoff.md`).
  - `prompt-engineering` (bumped to **v1.1.0**): Replaced static 5-question list with workspace recon + adaptive 1-by-1 decision-tree discovery, and added `Multi-Agent Wave Pack` mode generating Coordinator + Disjoint Self-Contained Worker Briefs + Adversarial Critic prompt architectures (`references/multi-agent-prompt-packs.md`).
- **Dependencies**: Bumped `commander` to `15.1.0`, `yaml` to `2.9.1`, `@commitlint/cli` to `21.2.4`, and `@commitlint/config-conventional` to `21.2.4`.

### Fixed
- **CI Quality Gate & Validation Hardening (`scripts/validate.js`, `scripts/sync-catalog.js`, `.github/workflows/`)**:
  - Implemented real enforcement for `--readme-check` (verifying every skill is registered in the root `README.md` table with matching SemVer version) and `--versions` / `--version-bump-required` (verifying modified skills increment SemVer relative to base ref).
  - Made `scripts/sync-catalog.js` idempotent (preserving `generated` timestamp when skill metadata is unchanged) to prevent redundant post-merge commits and stacked-PR merge conflicts.
  - Added `npm test` execution and `set -o pipefail` to `.github/workflows/quality-gate.yml` and full PR branch diffing (`origin/<base_ref>`) to `.github/workflows/validate.yml`.
- **CLI Global Antigravity Path**: Corrected machine-local installation and diagnostic paths in `cli/commands/install.js` and `cli/commands/doctor.js` to target `~/.gemini/config/skills/`, aligning with Antigravity's native customization discovery system.

## [1.2.0] - 2026-10-01

### Added

- **New Supreme Skills**:
  - `pr-craftsman` (v1.0.0) — Supreme Pull Request engineering skill that reverse-engineers code diffs and commit sequences into crystal-clear, human-reviewable PRs. Features automated Mermaid architectural flow diagrams, One-Way vs. Two-Way Door classification, test evidence checklists, and reviewer cognitive acceleration.
  - `codebase-design` (v1.0.0) — Supreme software design skill grounded in John Ousterhout's *A Philosophy of Software Design*. Diagnoses shallow modules, collapses unnecessary classitis/pass-through layers, and discovers high-leverage architectural seams.
  - `retrospective-agent` (v1.0.0) — Autonomous compound learning and institutional memory engine. Audits agent session trajectories, compiler backtracking, and PR review comments to update `coding-standards.md` and `AGENTS.md` while actively pruning obsolete rules.
  - `web-pentest-agent` (v1.0.0) — Autonomous web penetration testing skill orchestrating 6-phase security assessments (passive recon, OWASP Top 10, JWT/API analysis, adversarial verification, CVSS v3.1 scoring, and executive/technical reporting).

### Changed

- **Major Skill Upgrades (PR Bottleneck & AX Architecture)**:
  - `code-review` (bumped to **v1.3.0**):
    - Added One-Way vs. Two-Way Door classification for risk triage.
    - Integrated visual Mermaid blast radius diagrams without suppressing textual analysis.
    - Established Active Remediation Protocol with human-in-the-loop interactive suggestions (zero unilateral commits/posting).
    - Added graceful fallback for `coding-standards.md` (baseline quality maintained; creation suggested at conclusion).
  - `clean-architecture` (bumped to **v1.2.0**):
    - Integrated Deep Modules paradigm (`references/deep-modules.md`).
    - Added Anti-Pattern 9 (Anti-Anemic Use Cases & Classitis) to combat shallow pass-through classes.
  - `qa-engineer` (bumped to **v1.1.0**) & `bug-hunter` (bumped to **v1.2.0**):
    - Added `references/anti-tautological-tests.md` banning tautological mock assertions.
    - Enforced strict boundary: pure unit tests with zero mocks for domain logic; real behavioral verification via Testcontainers/in-memory DB for integration tests.
  - `spec-driven-development` (bumped to **v1.1.0**):
    - Expanded SDD workflow to 7 phases (Active Review, Visual PR, Retrospective).
    - Added `references/retrospective-feedback.md` to feed review learnings back into specifications.
  - `migration-reviewer` (bumped to **v1.1.0**):
    - Added One-Way vs. Two-Way Door classification for database changes.
    - Added visual Mermaid database lock and transaction queue analyzer.
  - `quality-gate` (bumped to **v1.2.0**):
    - Added mock inflation audit in Phase 4.
    - Added visual risk dashboard and doors classification in Phase 7.

## [1.1.0] - 2026-07-04

### Added


- **Skills Registry**:
  - `image-media-engine` bumped to **v1.1.0**:
    - **New Script**: `vectorize-image.py` — High-precision bitmap-to-SVG vectorizer using OpenCV contour extraction, Bézier curve fitting, `fill-rule="evenodd"` for transparent cutouts, and optional linear gradients.
    - **New Script**: `export-brandbook-pdf.py` — Automated 10-page 300 DPI agency Brandbook PDF exporter via PIL (no browser Ctrl+P required).
    - **New Reference**: `orchestration-memory-sdd.md` — Sub-agent orchestration architecture, persistent project memory (`.media-engine/projects/<client_id>/`), Loss Function Reward Matrix, Surgical State Locking, and SDD/Prompt-Engineering synergy framework.
    - **New Reference**: `brandbook-pdf-agency-template.md` — Pentagram/Landor-style 10-page PDF layout specification.
    - **New Example**: `high-precision-vectorization-pipeline.md` — End-to-end vectorization workflow.
    - **Expanded SKILL.md**: Discovery matrix updated with persistent memory and PDF automation questions; response format expanded to 5 phases (Discovery, SDD/Vectorization, Sub-Agent Orchestration, Automation Scripts, Frontend Integration).
    - **Eval Suite**: Expanded from 17 to 27 test cases (+10 covering vectorization, PDF export, state locking, orchestration, context compaction, and sketch translation).

- **AI Coding Tool Configurations (Workspace)**:
  - Repository is now fully onboarded with configuration files for Antigravity, Claude Code, Cursor, GitHub Copilot, and Gemini Code Assist.
  - Native MCP configuration for the local orchestrator (`.antigravity/mcp.json`).

- **Skills Registry**:
  - `ai-onboarding` (v1.0.0) — Supreme autonomous skill that performs deep repository analysis and generates all AI initialization files for 7+ AI coding tools (Antigravity, Claude Code, Cursor, GitHub Copilot, Windsurf, Aider, Gemini Code Assist) from a single repo scan. Level 4 Autonomous Operator with 4 internal agents (Scanner, Classifier, Generator, Validator), 13 per-tool templates, 4 references, 4 knowledge graphs, 2 examples (Node.js API + Python monorepo), and 13-case eval suite. Supports New, Update, and Guide modes. Cross-pollinates existing AI configs.

- **Skills Registry**:
  - `clean-architecture` bumped to **v1.1.0**:
    - **Bug Fix**: Corrected `adapters.md`/`drivers.md` references to `adapters-drivers.md` in SKILL.md.
    - **New Modules**: `error-handling.md`, `cqrs-events.md`, `anti-patterns.md`, `contracts-catalog.md`, `observability.md`.
    - **Enriched Modules**: All 7 existing reference modules expanded with interface contracts from production codebase (~70 interfaces absorbed).
    - **Example Tests**: Both examples (CheckoutSaga, PaymentGateway) now include unit tests following Triple AAA.
    - **Golden Answers**: Eval suite now includes expected responses, scoring rubric, and 5 new prompts.
    - **Updated Graph**: Dependency graph includes Shared Kernel, Cross-Cutting, and CQRS nodes.
    - **Level 2.5 Disclaimer**: Orchestrators module notes this is a practical extension, not canonical.

- **Skills Registry**:
  - `local-ai-orchestrator` (v1.0.0) — A unified TypeScript orchestrator that exposes the 5 local AI tools (AST, Chunking, Sandbox, Patch, Infra State) with strict JSON Schemas and async execution wrappers compatible with Ollama, Claude, and Antigravity. Uses polyglot bridging to underlying Python/Node scripts.

- **Skills Registry**:
  - `query-homelab-state` (v1.0.0) — Query the health, available resources (CPU/RAM), and logs of specific containers running in a local cluster or Docker host. Intelligent orchestrator fallback from Docker to Kubernetes. Supports safe log tailing and dual Python/Node.js architecture.

- **Skills Registry**:
  - `apply-structural-patch` (v1.0.0) — Apply surgical code changes using unified Git patch format instead of rewriting the whole file in the chat. Drastically reduces output tokens and avoids syntax truncations. Script handles python/node detection and git apply/patch fallback.

- **Skills Registry**:
  - `bug-hunter` (v1.1.0) — Supreme autonomous skill that performs a comprehensive, multi-agent codebase sweep to identify concrete bugs (correctness, concurrency, monetary, logic, memory, and security flaws) AND structurally audits existing tests. Uses an adversarial verification process via sub-agents to refute false positives for bugs, and evaluates test effectiveness, fragility, and coverage gaps, grouping domains by inferred financial risk. Generates a highly detailed, dual-dashboard markdown report.

- **Skills Registry**:
  - `execute-in-sandbox` (v1.0.0) — Executes unit tests, build commands, or scripts generated by the AI inside a secure, isolated Docker sandbox. Captures exact stdout/stderr to safely evaluate generated code without harming the host system. Supports read-only mounts and configurable images.

- **Skills Registry**:
  - `read-file-chunked` (v1.0.0) — Reads large files in specific chunks with pagination, providing exact lines to the model. Prevents context window overflow and VRAM spikes by extracting only the requested subset of lines. Supports both Python and Node.js environments.

- **Skills Registry**:
  - `explore-codebase-ast` (v1.0.0) — Maps the file tree of a project analyzing the internal structure (AST) to identify inheritances, entities, interfaces, and controllers without blowing up the context window. Uses Python and `tree-sitter` for polyglot support, falling back to Node.js regex parsing. Level 3 complexity with scripts, examples, and eval suite.

- **Skills Registry**:
  - `code-review` (v1.0.0) — Polyglot code review skill that analyzes MRs/PRs or individual files across any language and framework. Generates anchored inline comments on GitHub, GitLab, or Bitbucket via MCP or pre-generated scripts. Uses project indexing for context persistence and delegates to complementary skills when detected. Level 5 complexity with dynamic agent routing, lenses, examples, and test suite.
  - `ux-specialist` (v1.0.0) - UX Specialist Agent for usability, accessibility, and user experience.
  - `devops-agent` (v1.0.0) — DevOps Engineer Agent for platform stability, automation, continuous integration/delivery, and observability. Level 2 complexity with examples and test suite.
  - `enterprise-architect` (v1.0.0) — Enterprise Architect Agent for architectural integrity, governance, and systemic risk analysis. Level 4 complexity with references, graph, examples, and test suite.
  - `product-manager` (v1.0.0) — Senior PM Agent for discovery, prioritization, and strategy with RICE/WSJF/Kano frameworks.
  - `staff-engineer` (v1.0.0) — Staff Engineer Agent for cross-functional engineering diagnosis, redundancy elimination, shared library design, DORA analysis, and organizational scalability. Level 4 complexity with anti-patterns catalog, output templates, heuristics graph, 2 examples, and 16-case eval suite.
  - `dba-agent` (v1.0.0) — DBA Agent specialized in database performance, integrity, and security. Supports query optimization, index design, N+1 detection, migration safety review, transaction audit, partition/shard planning, and replication analysis. Level 4 complexity with principles reference, heuristics graph, 2 examples, and 16-case eval suite (10 valid + 3 misuse + 3 edge cases).
  - `security-engineer` (v1.0.0) — Security Engineer Agent applying Security by Design and defense-in-depth. Covers threat modeling (STRIDE), CVE identification, IAM review, auth/crypto audit, secrets scanning, HTTP header audit, pipeline security, and supply chain analysis. Level 4 complexity with OWASP/CVSS/severity references, agentic state-machine graph, 2 realistic audit examples (Node.js API + Kubernetes IAM), and 16-case eval suite (10 valid + 3 misuse + 3 edge cases). Structured output uses CVSS v3.1 scoring and P0–P3 prioritization.
  - `migration-reviewer` (v1.0.0) — Migration Reviewer Agent that receives database migrations in any format (Knex, Prisma, Sequelize, TypeORM, Django, Rails, raw SQL, or informal descriptions), performs DBA-grade safety and impact analysis, and generates Slack-ready Markdown approval reports for Stack Leaders and Holders. Level 4 complexity with safety-checklist reference, heuristics graph, 2 examples (Knex NOT NULL + informal multi-table), and 16-case eval suite (10 valid + 3 misuse + 3 edge cases). Compatible with Agent Skills open standard (Claude Code + Antigravity).

- **CLI Tooling**:
  - Support for tracking and installing skills from `package.json`.
  - Added postinstall configuration and sync versions on update.
  - Pointed postinstall script to git repository URL.
  - Multi-client installation support: `--claude` flag installs skills to `.claude/skills/` (workspace) or `~/.claude/skills/` (global).
  - `--all-clients` flag installs for all supported clients (Antigravity + Claude Code) in a single command.
  - Same-path guard: prevents `cpSync` errors when installing from inside the registry repository.
  - Updated help text and usage documentation.

---

## [1.0.0] — 2026-05-03


### 🚀 Supreme Release

This initial release establishes the **Antigravity Skills Registry** as a production-grade ecosystem for AI-native capabilities.

#### Added

- **Core Architecture**:
  - Modular workspace structure in `.agents/`.
  - Self-governing repository logic with automated validation.
  - Multi-agent cognitive simulation framework for skills.
- **Skills Registry**:
  - `clean-architecture` (v1.0.0) — Senior system with SOLID, DDD, and modular context loading.
  - `prompt-engineering` (v1.0.0) — High-performance prompt architecture system.
  - `repository-maintainer` (v1.0.0) — AI-powered governance and quality enforcement.
  - `skill-creator` (v2.0.0) — Guided skill scaffolding with agentic reasoning.
  - `spec-driven-development` (v1.0.0) — SDD workflow orchestration.
- **CLI Tooling**:
  - `npx antigravity` for installation, listing, and health checks.
  - Support for Git-based installation: `npx github:fabioferreccio/antigravity-skills install <skill>`.
- **Infrastructure & CI/CD**:
  - Optimized Docker-based CI using `pnpm` and `corepack` (builds in ~20s).
  - Comprehensive validation suite for structure, frontmatter, and naming.
  - Automatic catalog synchronization.

#### Security
- Declared sandboxing policies for every skill.
- No-network-by-default security model.

---

[1.0.0]: https://github.com/fabioferreccio/antigravity-skills/releases/tag/v1.0.0
