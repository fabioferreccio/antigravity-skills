# Codebase Feasibility Reconnaissance & Multi-Agent Engineering Handoff

This reference closes the gap between Product Strategy and AI Engineering Execution in `product-manager`.

---

## 1. Phase 0: Silent Codebase Feasibility Reconnaissance

Whenever `product-manager` runs inside an active code repository:
1. **Scan Before Scoring Effort**:
   - Inspect `package.json`, `prisma/schema.prisma` (or migrations/models), existing feature modules, feature-flag utilities, analytics SDKs, and auth roles.
2. **Ground RICE / WSJF Effort in Code Reality**:
   - Replace guessed effort scores with **evidence-grounded feasibility**:
     - *Reuse Leverage*: Does 70% of the entity/API already exist? (Effort ↓, Confidence ↑).
     - *Hidden Coupling / Tech Debt*: Does the feature touch legacy monolith billing or require a 🔴 One-Way Door schema migration? (Effort ↑, Risk ↑).
3. **Never Ask Code-Discoverable Questions**:
   - Never ask the stakeholder which payment gateway, framework, or database is installed if the workspace manifests already reveal it.

---

## 2. Iterative 1-by-1 Stakeholder Discovery Interview

When product inputs lack clear hypotheses, baseline metrics, or boundary rules:
- Interview the stakeholder **one question at a time** in accessible PT-BR (preferring interactive choice UI tools when available).
- Lead every question with `(Recommended)` + 1-line product/ROI rationale.
- Resolve high-level strategic branches (*Problem vs. Symptom* → *Target Persona & Metric* → *MVP Slice vs. Non-Goals* → *Operational Failure Recovery*) before asking detail questions.

---

## 3. Execution Mode: `Engineering & Multi-Agent Handoff`

Once an initiative receives a **GO** recommendation (or when the user asks to translate a PRD/Epic into an AI execution blueprint), compile the **Engineering & Multi-Agent Handoff Pack**:

```markdown
## Engineering & Multi-Agent Execution Handoff

### 1. Reversibility & Blast Radius
- **Door Type**: `<🟢 Two-Way Door (Feature-flagged / Reversible) | 🔴 One-Way Door (Schema / Billing / Public API)>`
- **Codebase Touchpoints**: `<Existing modules/schemas detected in Phase 0>`
- **Rollback Trigger**: `<Exact metric threshold or error rate that triggers kill-switch>`

### 2. Deterministic Acceptance Invariants
- `REQ-01`: `<Business rule + metric instrumentation event>`
- `NG-01`: `<Explicit MVP cut / out-of-scope boundary>`

### 3. Multi-Agent Wave Division (Zero File Overlap)
| Wave | Specialist Agent Role | MVP Slice Responsibility | Exclusive Write Paths | Verification Gate |
|---|---|---|---|---|
| W1 | `Domain & Data Contract Agent` | Entities, schema & analytics events | `src/domain/**`, `prisma/**` | `npm run typecheck` |
| W2 | `Backend Use-Case Agent` | Core business rules & kill-switch flag | `src/modules/<feature>/**` | `npm test -- <feature>` |
| W2 | `UX & Instrumentation Agent` | UI flow, empty/error states & tracking | `src/web/<feature>/**` | `npm test -- web` |
| W3 | `Adversarial QA & KPI Verifier` | E2E acceptance + guardrail assertions | `tests/e2e/**` | `npm run test:e2e` |
```

> **Synergy Note**: Works 100% standalone using the schema above, or hands off seamlessly to `scope-architect` / `spec-driven-development` when installed.


---

## Regression Guardrails & Story Readiness Matrix ("What Must Not Break")

Before handing an approved backlog to engineering, append a compact **Handoff Contract** block:
1. **What Must Not Break (Production Invariants):** Explicit list of existing production behaviors, contracts, or data invariants that cannot regress.
2. **Rule-to-Story Traceability:** Map each Epic business rule (`BR-XX`) and edge case (`EC-XX`) to the exact Story ID that verifies it (never rewrite acceptance criteria here — point to the story).
3. **Story Readiness Status:** Mark every story explicitly as `READY` or `BLOCKED` (listing the exact unresolved dependency or open decision).
