# Onboarding Phases & Forensic Legacy Protocol

Load this reference when executing Phases 0–6 of `ai-onboarding`.

## Forensic Legacy Reconnaissance Protocol (Zero-AI Repositories)

When a repository has **zero prior AI configs** (`AGENTS.md`, `CLAUDE.md`, `.cursorrules`, etc. are all absent), shallow manifest scanning is NOT enough. Before generating rules:

1. **Read Real Entrypoints**: Open the application entrypoint (`main.ts`, `app.ts`, `index.*`, `server.*`, `manage.py`, `cmd/*/main.go`) to verify DI wiring, error middleware, auth guards, and config loading.
2. **Trace 2–3 Vertical Feature Slices End-to-End**: Pick 2–3 real features and read `route/controller -> service/use-case -> repository/model -> test` with exact `file:line` citations. Record:
   - How input validation is enforced (DTOs, Zod, Pydantic, class-validator, manual checks).
   - How errors are thrown and mapped (Result pattern, custom domain errors, global filters).
   - How database queries/transactions and tests (unit vs. integration, mocking conventions) are actually written.
3. **Run Git Archaeology (When `.git` Exists)**:
   - Run `git log -n 30 --oneline` and inspect recent `fix:` / `revert:` commits and high-churn files (`git log -n 50 --name-only --pretty=format:`).
   - Extract real commit conventions, fragile legacy hotspots, and areas with hidden invariants.
4. **Verify Commands & CI Reality**:
   - Inspect `.github/workflows/*`, `Makefile`, `Dockerfile`, and `package.json` / `pyproject.toml` scripts.
   - Distinguish **verified executable commands** (test/lint/typecheck/build) from unverified scripts; run safe dry checks (`--help` or `lint`/`test` when permitted) or mark unrun commands clearly.
5. **Catalog Legacy Landmines & Sacred Invariants**:
   - Generated files (`*.gen.*`, Prisma clients, OpenAPI outputs) that must NEVER be hand-edited.
   - Dual/half-migrated patterns (e.g., legacy callbacks vs. new async modules) and which pattern NEW code must follow.
   - High-blast-radius zones (auth, billing/payments, database migrations, `.env`/secrets).

## Phase 2: Classification

Classify across 4 dimensions using `agents/classifier.md`:
- **Stack Type**: `frontend | backend | fullstack | library | cli | monorepo | mobile | desktop`
- **Complexity**: `simple | standard | complex | enterprise`
- **Team Context**: `solo | small-team | large-team | open-source`
- **Maturity**: `greenfield | active-development | legacy | maintenance-mode`

Present the summary in Brazilian Portuguese (pt-BR) before asking target tools.

## Phase 3: Target Selection

Ask one concise question in pt-BR listing detected tools (`graph/output-routing.yaml`). Default: `Antigravity` (`AGENTS.md` + `.agents/rules/` + optional `.antigravity/mcp.json`) + `Claude Code` (`CLAUDE.md` + `.claude/rules/`) + any existing detected tool.

## Phase 4: Generation & Deduplication

1. Read `agents/generator.md`, `references/tool-compatibility-matrix.md`, `references/config-locations.md`, and `references/enforceable-guards-and-rules.md`.
2. **Single Source of Truth**: `AGENTS.md` (≤ 150 lines) holds the Mandatory Execution Contract, verified commands, architecture, golden-path anchors, and legacy landmines.
3. **Aggressive Deduplication**: `CLAUDE.md` and `GEMINI.md` begin with `> See AGENTS.md for full project context.` and add ONLY tool-specific instructions.
4. **Enforceable Rule Packs**: Generate `.agents/rules/00-core-guards.md` (mandatory pre-edit & pre-done checks), plus focused topic rules (`code-style.md`, `workflow.md`, `boundaries.md`, and matching `.claude/rules/` / `.cursor/rules/`) using **Trigger → Must → Verify → Wrong vs. Right** format.
5. **Update Mode**: Never discard user-added sections when merging into existing configs.

## Phase 5–6: Validation & Delivery

1. Validate with `agents/validator.md` (zero `{{placeholders}}`, real verified commands, real `file:line` golden-path anchors, no secrets, `AGENTS.md` ≤ 150 lines, rule files ≤ 60 lines).
2. Also recommend **mechanical enforcement** gaps found during recon (e.g., missing CI workflow step, pre-commit hook, or strict compiler/linter rule) so AI rules are backed by automated gates.
3. Present the generated file manifest and per-tool verification checklist in pt-BR.
