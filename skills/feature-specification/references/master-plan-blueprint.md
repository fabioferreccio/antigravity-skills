# Master Execution Plan Blueprint (`docs/plans/<slug>-plan.md` + Interactive Session Artifact)

`scope-architect` natively generates a complete, approval-ready technical blueprint without relying on `/plan`.

In **Phase 4 (Dual-Output Gate)**, write this plan to:
1. **Repository Versioned File**: `docs/plans/<slug>-plan.md` (commits cleanly alongside the code or docs).
2. **Interactive Session Artifact** *(when an Artifact Directory is present in the runtime)*: `<Artifact Directory>/<slug>-plan.md` with `ArtifactMetadata: { UserFacing: true, RequestFeedback: true, Summary: "..." }` so the user gets a native approval UI.

---

## Canonical Master Plan Schema

```markdown
# Master Execution Plan: <Feature / Task Title>

- **Scope Reference**: `docs/plans/<slug>-scope.md`
- **Plan Status**: `AWAITING_APPROVAL` <!-- Updates to APPROVED -> IN_PROGRESS -> COMPLETED -->
- **Reversibility Classification**: `<🟢 Two-Way Door (Reversible) | 🔴 One-Way Door (Irreversible / High-Impact)>`
- **Blast Radius**: `<Affected modules, schemas, APIs, UI routes>`

---

## 1. User Review Required & Key Trade-offs

> [!IMPORTANT]
> **Reversibility & Blast Radius**: <Explain any schema migrations, public contract changes, auth modifications, or key architectural choices requiring explicit stakeholder sign-off.>

## 2. Target Architecture & Execution Flow

```mermaid
flowchart TD
    subgraph W1["Wave 1: Foundation & Contracts"]
        S1["Step 1.1: Domain Models & Ports"]
        S2["Step 1.2: DB Schema / Migration"]
    end
    subgraph W2["Wave 2: Parallel Implementation"]
        S3["Step 2.1: Backend Use Cases & API (Agent: backend-core)"]
        S4["Step 2.2: Client UI & State Flows (Agent: frontend-ui)"]
    end
    subgraph W3["Wave 3: Integration & Adversarial QA"]
        S5["Step 3.1: E2E Wiring & Edge-Case Verification (Agent: qa-verifier)"]
    end
    W1 --> W2 --> W3
```

## 3. Multi-Agent Roster & Division Matrix

Every agent has **disjoint file write ownership** within its wave so parallel execution never causes merge or overwrite collisions.

| Agent ID | Specialist Role | Execution Wave(s) | Workspace Mode | Exclusive Write Ownership (Globs) | Read-Only Context |
|---|---|---|---|---|---|
| `AG-01` | `<Domain & Schema Architect>` | `Wave 1` | `inherit` | `src/domain/**`, `prisma/**` | `docs/plans/<slug>-scope.md` |
| `AG-02` | `<API & Integration Engineer>` | `Wave 2` | `share` / `inherit` | `src/application/**`, `src/presentation/**` | `src/domain/**`, `*-scope.md` |
| `AG-03` | `<UI/UX Workflow Engineer>` | `Wave 2` | `share` / `inherit` | `src/web/**`, `src/components/**` | API contracts from `Wave 1` |
| `AG-04` | `<Adversarial QA & Gatekeeper>` | `Wave 3` | `inherit` | `tests/**`, `e2e/**` | Entire workspace + `*-scope.md` |

### Self-Contained Agent Briefs
For each agent in the table above, define its exact, copy-ready dispatch brief:

#### Brief `AG-01`: `<Role Title>`
- **Mission**: `<Exact deliverable>`
- **Requirements Covered**: `REQ-01, REQ-02`
- **Owned Files**: `<explicit paths>` (STRICT: Do not edit files outside this list)
- **Input Contracts**: `<types, schemas, invariants>`
- **Done Criteria**: `<exact unit test / typecheck command returning exit code 0>`

*(Repeat for each Agent ID)*

---

## 4. Proposed File Changes by Component

Order logically (dependencies and shared contracts first). Demarcate every file with `[NEW]`, `[MODIFY]`, or `[DELETE]`.

### Component A: `<Domain / Data Layer>`
#### [NEW] `path/to/file.ts`
- Purpose, key interfaces/signatures, and invariants enforced (`REQ-01`).
#### [MODIFY] `path/to/existing.ts`
- Exact surgical modification and backward-compatibility note.

---

### Component B: `<Application / API / UI Layer>`
#### [NEW] `path/to/handler.ts`
- Contract, validation rules, error codes, and edge-case handling (`AC-02`).

---

## 5. Ordered Execution Waves & Step Checklist

- [ ] **Wave 1 — Contracts & Foundation** *(Sequential Prerequisite)*
  - [ ] **Step 1.1** (`AG-01` · Covers `REQ-01`): <Action> → **Verify**: `<exact command>`
- [ ] **Wave 2 — Core Feature Build** *(Parallelizable — Disjoint File Sets)*
  - [ ] **Step 2.1** (`AG-02` · Covers `REQ-02`, `REQ-03`): <Action> → **Verify**: `<exact command>`
  - [ ] **Step 2.2** (`AG-03` · Covers `REQ-04`): <Action> → **Verify**: `<exact command>`
- [ ] **Wave 3 — Integration, Edge Cases & Final QA** *(Sequential Gate)*
  - [ ] **Step 3.1** (`AG-04` · Covers `AC-01..AC-N`): <Action> → **Verify**: `<exact full test suite command>`

---

## 6. Traceability & Verification Plan

### Requirement-to-Test Traceability Matrix
| Scope ID | Acceptance Criterion | Owner Step / Agent | Automated Verification Command |
|---|---|---|---|
| `REQ-01` | `AC-01` | `Step 1.1 (AG-01)` | `<exact test command>` |
| `REQ-02` | `AC-02` | `Step 2.1 (AG-02)` | `<exact test command>` |

### Manual / Stakeholder Verification Steps
1. <Clear step-by-step check the end-client or reviewer can perform to validate the finished feature.>
```
