# Multi-Agent Division & Checkpointed Orchestration Matrix

This reference defines how `scope-architect` partitions complex work across specialized agents and executes waves reliably without external skill dependencies.

---

## 1. When to Use Single-Agent Steps vs. Multi-Agent Waves

Do not spawn subagents gratuitously for tiny tasks; size the topology to the task's real complexity:

| Task Scale | Recommended Topology | Execution Mode |
|---|---|---|
| **Small** (≤ 3 files, single layer, < 150 LOC) | **1 Specialist Role** (`Core Builder` + inline verification) | Direct sequential steps by the primary agent |
| **Medium** (4–10 files, 2 layers e.g. API + Tests or Backend + UI) | **2–3 Specialist Roles** across 2 Waves (`Foundation` → `Build` → `QA`) | Sequential or 2-way parallel subagents after contract lock |
| **Large / Cross-Cutting** (10+ files, DB + Backend + Frontend + Integrations + QA) | **4–6 Specialist Roles** across 3–4 DAG Waves | Contract-first Wave 1, parallel Wave 2 subagents, adversarial QA Wave 3 |

---

## 2. Built-In Self-Contained Specialist Archetypes

Because `scope-architect` never assumes external skills are installed, every subagent brief embeds the necessary engineering guardrails directly from these archetypes:

1. **`Contract & Domain Architect`**
   - **Owns**: Shared TypeScript/Python/Go interfaces, domain entities, value objects, database schemas/migrations, OpenAPI/Zod contracts.
   - **Rule**: Runs in **Wave 1** so all downstream parallel agents code against locked, compiled contracts rather than guessing payloads.
2. **`Backend & Integration Engineer`**
   - **Owns**: Use cases, controllers/handlers, repositories, queue workers, external SDK adapters, idempotency & transaction boundaries.
   - **Rule**: Enforces strict input validation, structured error handling, and zero PII/secret leakage in logs.
3. **`Frontend & UX Flow Engineer`**
   - **Owns**: Pages, components, state stores, form validation, loading/empty/error states, WCAG keyboard & contrast compliance.
   - **Rule**: Implements every client-agreed edge state (double-submit lock, offline/retry feedback, empty state) defined in `*-scope.md`.
4. **`Infrastructure & Migration Specialist`**
   - **Owns**: CI/CD configs, Docker/Compose, environment variable schemas (`.env.example`), non-locking DB migrations, rollback scripts.
   - **Rule**: Flags One-Way Doors explicitly and ensures backward-compatible expand/contract migrations.
5. **`Adversarial QA & Verification Gatekeeper`**
   - **Owns**: Unit, integration, and E2E verification suites; edge-case falsification against `AC-01..AC-N`.
   - **Rule**: Attempts to **break** the implementation using the Failure Modes table in `*-scope.md`. Rejects tautological mock-only tests when real behavioral tests are feasible.

---

## 3. Conflict-Free Parallelism Rules (Zero File Collisions)

When two or more agents run in parallel in the same Wave:

1. **Contract Freeze Prerequisite**: Shared files (`package.json`, root dependency lockfiles, barrel `index.ts` exports, shared DTOs/types, Prisma schema) MUST be finalized in **Wave 1** before fanning out.
2. **Disjoint Write Globs**:
   - Validate mathematically: $\text{WriteSet}(A_i) \cap \text{WriteSet}(A_j) = \emptyset$ for all parallel agents $i \neq j$ in Wave $W$.
   - If two tasks must edit the same file (e.g., `app.module.ts` or `routes.tsx`), either:
     - Keep those edits in a short **Integration Wave** after the parallel wave finishes, OR
     - Run those two tasks sequentially.
3. **Self-Contained Subagent Prompt Structure**:
   Subagents start with a fresh context window and cannot see the chat interview. Every `invoke_subagent` prompt MUST include:
   - Path to `docs/plans/<slug>-scope.md` and `docs/plans/<slug>-plan.md` to read first.
   - Exact Step IDs and `REQ-*` / `AC-*` IDs owned by that subagent.
   - Exact list of files allowed to create/modify, and explicit ban on touching any other path.
   - Exact verification command to run before reporting completion, plus required structured return format (files changed, tests executed, exit codes, residual risks).

---

## 4. Runtime Graceful Degradation

- **Multi-Agent Runtime (e.g., Antigravity `invoke_subagent` / Claude Task tool)**:
  - Dispatch parallel waves via `invoke_subagent` using appropriate workspace modes (`inherit` for disjoint file globs or read-only audits; `share`/`branch` when isolated builds are required).
  - Wait reactively for subagents to complete (never busy-poll), then run the wave integration check.
- **Single-Agent Runtime**:
  - Execute the exact same waves and agent briefs sequentially in topological order, adopting each specialist lens and running its verification gate before advancing to the next step.

---

## 5. Failure & Drift Recovery Protocol (Phase 5)

During execution, after **every** step or wave:
1. Execute the declared verification command (`npm test`, `tsc --noEmit`, `pytest`, etc.).
2. Check **Scope Drift**: Did the code add unrequested behavior (`NG-*`) or miss an invariant (`REQ-*`)?
3. If a test fails or a hidden technical blocker emerges:
   - **HALT** progression to the next wave.
   - Attempt targeted root-cause fix within the current step's scope (up to 2 iterations).
   - If the blocker requires changing a locked product rule in `*-scope.md`, stop immediately, explain the discovery clearly in PT-BR to the user, propose the recommended scope/plan amendment, and obtain confirmation before continuing.
