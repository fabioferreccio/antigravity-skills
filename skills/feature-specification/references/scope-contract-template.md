# Scope Contract Template (`docs/plans/<slug>-scope.md`)

Once Phase 1 (Decision-Tree Interview) reaches **Zero Ambiguity**, synthesize every business and technical decision into a deterministic **Scope Contract** saved at `docs/plans/<slug>-scope.md` (written in clear, formal English per repository governance).

This file is the **immutable Single Source of Truth ("The What")** that all downstream agents and verification checks must obey.

---

## Canonical Markdown Schema

```markdown
# Scope Contract: <Feature / Task Title>

- **Slug**: `<slug>`
- **Status**: `LOCKED`
- **Date**: `<YYYY-MM-DD>`
- **Stakeholder Mode**: `<End-Client Business | Hybrid Technical>`
- **Target Workspace**: `<repo or module name>`

---

## 1. Executive Summary & Objective
<2–4 sentences stating the exact problem being solved, target users, and expected outcome.>

## 2. Codebase Baseline (Discovered in Phase 0)
- **Detected Stack**: `<runtime, framework, ORM, UI library, test runner>`
- **Existing Reusable Assets**: `<existing entities, services, components, auth guards discovered>`
- **Architectural Constraints**: `<conventions from AGENTS.md / codebase structure>`

## 3. Actors & Authorization Matrix
| Actor / Role | Permitted Actions | Forbidden Actions / Boundaries |
|---|---|---|
| `<Role 1>` | `<exact capabilities>` | `<explicit blocks>` |

## 4. Decision Log (Resolved Interview Branches)
| # | Decision Topic | Chosen Path | Rationale / Client Constraint |
|---|---|---|---|
| D1 | `<Parent branch>` | `<Confirmed decision>` | `<Why this option won>` |
| D2 | `<Child branch>` | `<Confirmed decision>` | `<Impact on scope>` |

## 5. Functional Requirements & Business Invariants
Each invariant MUST use a traceable ID (`REQ-01`, `REQ-02`...) so the Master Plan and QA Agent map 1:1 to it:
- **REQ-01**: <Deterministic rule — no vague adjectives like "fast" or "clean">
- **REQ-02**: <State transition, calculation formula, or validation boundary>
- **REQ-03**: <Idempotency, concurrency, or data-integrity invariant>

## 6. Edge Cases, Failure Modes & Recovery
| Scenario | Trigger Condition | Required System Behavior | User-Facing Feedback |
|---|---|---|---|
| `<Duplicate action>` | `<Double click / retry>` | `<Idempotent no-op or safe lock>` | `<Exact UX behavior>` |
| `<Downstream failure>` | `<Timeout / 5xx>` | `<Rollback / queue / graceful state>` | `<Clear recovery message>` |
| `<Legacy / Empty data>` | `<Missing field / 0 rows>` | `<Safe default / migration rule>` | `<Empty state UX>` |

## 7. Explicit Non-Goals (Out of Scope)
- **NG-01**: <Feature or edge workflow explicitly excluded to prevent AI overengineering>
- **NG-02**: <Future phase item>

## 8. Measurable Acceptance Criteria (Given / When / Then)
- **AC-01 (Maps to REQ-01)**:
  - **Given** `<precondition & actor>`
  - **When** `<action & payload>`
  - **Then** `<observable state change, side effect, and response>`
- **AC-02 (Maps to REQ-02 & Edge Case)**:
  - **Given** `<failure or boundary precondition>`
  - **When** `<action>`
  - **Then** `<invariant preserved, zero corruption, expected error/UX>`
```

---

## Pre-Plan Scope Audit Checklist

Before moving to Phase 3, verify:
1. Does every `REQ-*` map to at least one testable `AC-*`?
2. Are all client plain-language answers translated into unambiguous engineering invariants (e.g., *"não deixar cobrar duas vezes"* → *"Idempotency key enforced on `(order_id, action_type)` with unique DB constraint"*)?
3. Are Non-Goals explicit enough to stop subagents from inventing unrequested bells and whistles?
