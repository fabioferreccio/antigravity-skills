# Exploratory Testing Heuristics Catalog

Select **1 to 3 lenses** matching the artifact and lifecycle phase. Never dump every heuristic blindly — justify why each lens fits the target.

## Fast Selection Matrix

| Context / Artifact | Recommended Lenses |
|---|---|
| **Pre-code / Requirements & Specs** | `5W2H-Edges`, `User-Journeys`, `Failure-Modes` |
| **Frontend UI, Forms & Navigation** | `UI-Craft`, `Input-Boundaries`, `Feedback-A11y` |
| **REST / RPC APIs & Contracts** | `API-Contract`, `CRUD-Lifecycle`, `Cardinality` |
| **State Machines, Billing & Workflows** | `State-Transitions`, `Concurrency-MultiUser`, `Failure-Modes` |
| **Post-Deploy / Regression Triage** | `Regression-Focus`, `Product-Elements`, `Load-Flood` |

---

## Core Lenses

### 1. `5W2H-Edges` (Requirements Discovery)
Probe specifications before code exists: **Who** (roles, permissions, unauthenticated), **What** (data mutations, side effects), **When** (timezones, scheduling, expiration, DST), **Where** (regions, locales, currencies, devices), **Why** (business invariants), **How** (happy + degraded paths), **How Much** (limits, quotas, precision).

### 2. `User-Journeys` (End-to-End Persona Flows)
Model realistic user goals rather than isolated screens: first-time user, returning power user, interrupted session (tab close, network drop, back button), and cross-device continuation.

### 3. `UI-Craft` (Visual, Layout & Interaction Quality)
Inspect visual hierarchy, responsive breakpoints, overflow/truncation (long strings, zero-width spaces, RTL), z-index/modal stacking, focus trapping, and browser back/forward state consistency.

### 4. `Input-Boundaries` (Forms, Uploads & Data Entry)
Test beyond typing: copy-paste, browser autofill, IME/accents/emojis, leading/trailing whitespace, empty/null, max length +1, negative/zero/fractional decimals, special characters (`'`, `"`, `<script>`, SQL metacharacters), and malformed file uploads.

### 5. `Feedback-A11y` (System Visibility & Accessibility)
Verify every user action produces clear visual and screen-reader feedback: loading skeletons/spinners, disabled double-submit protection, inline validation tied to `aria-describedby`, toast/live-region announcements, and full keyboard navigation.

### 6. `API-Contract` (REST / RPC Endpoint Validation)
Validate: **Verbs & Status Codes** (proper 2xx/4xx/5xx, no 200-with-error-body), **Authentication & Authorization** (missing token, expired token, cross-tenant IDOR, role escalation), **Data Shapes** (missing required fields, extra unknown fields, wrong types), **Error Consistency** (RFC 7807 / uniform error schema, no stack-trace leaks), **Rate Limits & Idempotency**.

### 7. `CRUD-Lifecycle` (Data Persistence Integrity)
Trace Create, Read, Update (full + partial), Delete (soft vs. hard), and Restore: duplicate creation, updating non-existent or soft-deleted records, cascading effects on related entities, and audit trail accuracy.

### 8. `Cardinality` (Zero, One, Many, Limits)
Test collection boundaries: **0 items** (empty state), **1 item** (singular grammar, no pagination), **page-size - 1 / exact / + 1** (off-by-one pagination), **large volume** (memory/query timeout, virtual scrolling), and **duplicate items**.

### 9. `State-Transitions` (Lifecycle & Invariants)
Map every valid and invalid transition (e.g., `DRAFT → PAID → SHIPPED → REFUNDED`): attempt illegal jumps (`DRAFT → SHIPPED`), repeated transitions (double pay, double cancel), and terminal-state mutations.

### 10. `Concurrency-MultiUser` (Shared Resources & Race Conditions)
Test simultaneous writes to the same entity: double-click submissions, two tabs editing the same record, stale-read overwrites (optimistic locking / ETag), inventory/balance race conditions, and distributed idempotency keys.

### 11. `Failure-Modes` (Resilience & Degraded Dependencies)
Simulate downstream failures: timeouts, HTTP 500/503, partial batch failure, offline/flaky network, expired cache, queue dead-lettering, and graceful rollback/compensation.

### 12. `Regression-Focus` (Post-Change Risk Targeting)
Prioritize regression effort on: **Recent** changes, **Core** business flows, **Risky** high-complexity areas, **Configuration-sensitive** flags/env vars, **Repaired** bug areas (fixes often introduce adjacent bugs), and **Chronic** historically fragile modules.

### 13. `Product-Elements` (Holistic System Coverage)
Cross-check Structure (code/assets), Function (features), Data (inputs/outputs/persistence), Interfaces (UI/API/CLI), Platform (OS/browser/runtime), Operations (user patterns), and Time (concurrency/clocks/timeouts).

### 14. `Load-Flood` (Burst & Saturation Behavior)
Verify behavior under sudden spikes: rapid repeated clicks, bulk imports, large payloads, webhook bursts, and backpressure/throttling responses (`429 Retry-After`).

---

## Application Template (Per Lens)

For each selected lens, output:
1. **Lens & Rationale:** Why this lens applies to the target.
2. **High-Value Questions / Risks (P0–P3):** Concrete failure modes.
3. **Test Scenarios:** Actionable steps, test data, and expected outcome.
4. **Fact vs. Inference:** Explicitly tag what was observed in code/specs vs. hypothesized.


---

## Empathetic Usage & Misuse Scenarios (3-Scenario Pressure Test)

When pressure-testing a requirement, epic, or user story before development, craft **3 concrete lived narratives** featuring named personas in realistic adverse contexts:
1. **Stressed / Hurried Operator:** Real user under time pressure, distracted, or on a small/bright screen (exposes unclear CTAs, accidental destructive clicks, missing undo).
2. **Degraded Environment:** Flaky network, mid-action app/tab close, expired session, or device switch (exposes orphan state, lost drafts, duplicate submissions).
3. **Intentional Misuse / Gaming:** User attempting to bypass limits, exploit coupons/refunds, access another tenant's resource, or submit malformed data (exposes missing server-side guards).

For each scenario, output: **Persona & Situation → Friction / Failure Point → Open Decision / Missing Guardrail (P0–P2)**.
