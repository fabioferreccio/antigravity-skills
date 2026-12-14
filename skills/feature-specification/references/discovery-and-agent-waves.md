# Decision-Tree Discovery & Conflict-Free Agent Wave Matrix

This reference eliminates the two primary gaps in traditional Spec-Driven Development:
1. **Premature Spec Writing**: Writing `<feature>.spec.md` from an underspecified user prompt by guessing business rules.
2. **Single-Threaded Task Lists**: Generating flat `<feature>.tasks.md` lists without parallel execution waves, specialist agent roles, or disjoint file ownership boundaries.

---

## 1. Phase 0.5: Silent Recon & 1-by-1 Decision-Tree Interview

Before drafting `<feature>.spec.md`:

1. **Silent Repository Reconnaissance**:
   - Inspect manifests (`package.json`, `pyproject.toml`, `go.mod`), `constitution.md`, schemas, existing domain entities, and test suites.
   - **Ban**: NEVER ask the stakeholder facts already present in the codebase.
2. **Adaptive Persona Calibration**:
   - **Business / End-Client Stakeholder**: Zero technical jargon in questions; focus on business rules, eligibility, failure recovery UX, limits, and explicit non-goals.
   - **Technical Stakeholder**: Probe SLAs, idempotency, backward compatibility, rollout flags, and failure blast radius.
3. **One-by-One Branch Traversal**:
   - Ask **one question per turn** in Brazilian Portuguese (preferring structured choice UI tools like `ask_question` when available).
   - Always place your recommended option first, prefixed with `(Recommended)` and a 1-clause rationale.
   - Resolve parent decisions before dependent child decisions (pruning dead branches automatically).
   - Stop interviewing as soon as Objective, Actors/Permissions, Happy Path, Edge/Failure Modes, Legacy Data Behavior, Non-Goals, and Acceptance Criteria have **zero ambiguity**.

---

## 2. Phase 2 & 3 Upgrade: Multi-Agent Wave Topology in `*.plan.md` & `*.tasks.md`

When translating `<feature>.spec.md` into `<feature>.plan.md` and `<feature>.tasks.md`, partition work into **Conflict-Free Execution Waves (DAG)**:

### Wave Partitioning Rules
- **Wave 1 — Shared Contracts & Schema Foundation (Sequential)**:
  - Finalizes shared types, domain ports, DB migrations, and OpenAPI/Zod contracts first so downstream agents never guess interfaces.
- **Wave 2 — Parallel Domain/API/UI Builders (Concurrent)**:
  - Assigns each specialist agent an **Exclusive Write Ownership Glob**.
  - **Mathematical Invariant**: $\text{WriteGlobs}(A_i) \cap \text{WriteGlobs}(A_j) = \emptyset$ for all parallel agents $i \neq j$ in the same wave.
- **Wave 3 — Integration Wiring & Adversarial Verification (Sequential)**:
  - Connects module barrels/routes and runs unit, integration, and E2E verification against every Given/When/Then acceptance criterion in `<feature>.spec.md`.

### Required Agent Division Table in `<feature>.plan.md`

```markdown
## Multi-Agent Execution Topology

| Wave | Agent Role | Covered Spec IDs | Exclusive Write Paths | Verification Gate |
|---|---|---|---|---|
| W1 | `Contract & Schema Architect` | `REQ-01` | `src/domain/**`, `prisma/**` | `npm run typecheck` |
| W2 | `Application & API Builder` | `REQ-02, REQ-03` | `src/application/**`, `src/api/**` | `npm test -- api` |
| W2 | `Frontend Flow Builder` | `REQ-04` | `src/web/**` | `npm test -- web` |
| W3 | `Adversarial QA Verifier` | `AC-01..AC-N` | `tests/e2e/**` | `npm run test:e2e` |
```

### Self-Contained Task Format in `<feature>.tasks.md`

Group checkboxes by Wave and tag each task with its owner agent, exclusive files, and verification command:

```markdown
## Wave 1 — Foundation (Sequential)
- [ ] **T-1.1** `[Agent: Contract & Schema Architect]` (Covers `REQ-01`)
  - **Files**: `src/domain/refund.entity.ts`, `prisma/schema.prisma`
  - **Verify**: `npx tsc --noEmit`

## Wave 2 — Core Build (Parallel — Disjoint Files)
- [ ] **T-2.1** `[Agent: Application & API Builder]` (Covers `REQ-02`)
  - **Files**: `src/application/request-refund.usecase.ts`
  - **Verify**: `npm test -- request-refund`
- [ ] **T-2.2** `[Agent: Frontend Flow Builder]` (Covers `REQ-03`)
  - **Files**: `src/web/refund-modal.tsx`
  - **Verify**: `npm test -- refund-modal`
```

---

## 3. Runtime Graceful Degradation (Phase 4)

- **Subagent-Capable Runtimes**: Dispatch Wave 2 tasks in parallel via `invoke_subagent` with self-contained briefs (referencing `constitution.md`, `<feature>.spec.md`, `<feature>.plan.md`, owned files, and verification command), pausing at human checkpoints between waves.
- **Single-Agent Runtimes**: Execute tasks one at a time in wave order while honoring the exact same file boundaries, TDD verification commands, and Blue Diamond human checkpoints.
