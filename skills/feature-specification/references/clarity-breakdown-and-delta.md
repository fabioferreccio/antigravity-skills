# Requirements Clarity, PR-Sized Breakdown & Delta Refinement

## 1. Requirements Clarity & Scope-Cutting Audit (`clarity-audit`)

Run this filter before engineering starts to expose silent assumptions and eliminate non-essential scope:

1. **8-Dimension Exhaustion Filter:** Ask the hardest unanswered question in each dimension:
   - **Who:** Actors, roles, server-side authorization vs. UI hiding, approval thresholds.
   - **What:** Exact data boundaries, min/max limits, anti-abuse caps, pagination ceilings.
   - **When:** Sync vs. async, timeouts, expiration, concurrency, predictable traffic peaks.
   - **Where:** Source of truth, client vs. server ownership, downstream consumers impacted.
   - **Why:** Core user value vs. avoidable complexity.
   - **How:** Valid/invalid state transitions, idempotency, atomicity, fail-safe side.
   - **Keep:** Non-negotiable minimum for security and core correctness.
   - **Eliminate:** Ornamentation ("perfumaria") or premature abstractions to cut now.
2. **Non-Functional Quality Sweep:** Check only applicable dimensions — Performance/Latency, Security/Auth, Observability/Logs, Reliability/Rollback, Maintainability.
3. **Verdict:** Output `READY FOR DEV`, `READY WITH MINOR CLARIFICATIONS`, or `BLOCKED — RESOLVE OPEN GAPS`, plus a prioritized cut-list and delta recommendations.

---

## 2. PR-Sized Technical Breakdown (`breakdown`)

Decompose an approved story, spec, or handoff into implementable slices where **1 Task = 1 Pull Request**:
- **Size Heuristic:** Reviewable in a single code-review session (~1–3 days of engineering effort). Never giant multi-surface PRs; never trivial micro-PRs.
- **Per-Task Contract:** `[Stack] Clear PR Title`, scope summary, files/modules touched (verified in repo or marked `OPEN`), explicit dependencies (`blocked by`), and acceptance verification command.
- **Meeting Transcript Noise Cleaning (Optional):** When given a refinement transcript, strip only objective noise (audio issues, logistics, small talk, verbatim repetition) while preserving every technical constraint, schema detail, edge case, and open question.

---

## 3. Conditional End-to-End Solution Blueprint (Opt-In Only)

Never force a Solution Blueprint. Offer it **once** (never as a blocker) *only* when at least one trigger applies:
- Spans **multiple surfaces** (e.g., API + Web + Mobile).
- Requires **cross-team contract alignment** before opening PRs.
- Involves **data migration** or breaking/published contract changes.
- Team is **new to the domain**.

Tag every code/data touchpoint explicitly as `CONFIRMED` (read in repo), `HYPOTHESIS` (inferred), or `OPEN` (requires verification).

---

## 4. Delta / Refinement Mode

When updating an existing `*.spec.md` or `*.plan.md` with a targeted change:
- **Skip** full discovery interviews — diagnose only the sections touched by the delta.
- **Preserve Stable IDs:** Never renumber existing requirements, rules, or wave IDs.
- **Show Before/After Diff:** Present the exact section diff and flag any downstream test/handoff contract invalidated by the change before writing.
