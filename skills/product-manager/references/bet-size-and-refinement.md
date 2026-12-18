# Bet-Size Calibration, Investigative Questioning & Delta Mode

## 1. Bet-Size Calibration (`Small / Medium / Large`)

Calibrate discovery and documentation depth before starting so small changes never pay full PRD ceremony:

| Bet Size | Signal | Discovery & Artifact Depth |
|---|---|---|
| **Small (S)** | Incremental improvement on an existing surface; low blast radius; easily reversible | Compressed discovery (1–2 targeted checks); lightweight spec or story; no full PRD required |
| **Medium (M)** | New capability or workflow change; moderate effort; measurable KPI impact | Structured discovery + concise PRD + Epic/Story breakdown with Non-Goals & rollback trigger |
| **Large (L)** | Strategic bet, cross-team surface, pricing/billing/compliance, or One-Way Door | Full evidence-backed discovery (quant + qual + competitive), formal PRD, experiment/rollout plan, and multi-agent handoff |

---

## 2. Investigative `ask_question` Protocol (Zero Ambiguity)

When requirements, metrics, or scope boundaries are unclear after Phase 0 repo reconnaissance:
1. **Use `ask_question` 1-by-1:** Present **one decision per turn** using the interactive `ask_question` UI component (or numbered choices when unavailable), walking down each branch of the decision tree until zero blocking doubts remain.
2. **Question Anatomy:** Every question carries:
   - **`(Recommended)` option first** with a brief rationale.
   - **Why it matters** in one short phrase.
   - **Concrete example** of a useful answer when asking for metrics or constraints.
   - **Explicit fallback** (e.g., `"Not sure yet — log as open gap"`) so the user never feels forced to guess.
   - **Pacing indicator** for multi-dimension discovery (e.g., `Dimension 2 of 4`).

---

## 3. Delta / Refinement Mode (Existing Artifacts)

When updating an already-approved PRD, Epic, or Story with a targeted change:
- **Skip Phases 0–2 ceremony:** Diagnose only the sections affected by the delta.
- **Preserve Stable IDs:** Never renumber existing business rule (`BR-XX`), edge case (`EC-XX`), or story IDs.
- **Show Before/After Diff:** Present the exact section diff for one-shot approval.
- **Flag Downstream Invalidation:** If the delta alters scope, rules, or acceptance criteria, explicitly warn that existing engineering handoffs or test plans must be re-synced.

---

## 4. User Story INVEST & Traceability Gate

Every generated User Story must be **Independent, Negotiable, Valuable, Estimable, Small, and Testable** and explicitly declare:
- Traceability to parent business rules & edge cases (`not provided` if none exist).
- Testable acceptance criteria + Definition of Done.
- Explicit **Out of Scope / Non-Goals** for that slice.
