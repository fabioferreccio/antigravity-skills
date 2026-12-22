# Distributed Systems, Saga Pattern, Temporal & Enterprise Integration

Actionable patterns distilled from *Designing Data-Intensive Applications* (Kleppmann), *Domain-Driven Design* (Evans), *Patterns of Enterprise Application Architecture* (Fowler), *Enterprise Integration Patterns* (Hohpe & Woolf), and *Building Microservices* (Newman).

---

## 1. Saga Pattern (Distributed Transactions Without 2PC)

Use Sagas when a business workflow spans multiple services/databases and needs eventual consistency with explicit compensation.

| Style | When to Use | Trade-offs |
|---|---|---|
| **Orchestration** *(Recommended for >= 3 steps or complex compensation)* | Multi-step business processes (checkout, onboarding, billing) requiring centralized visibility, retries, and explicit compensation order | Single orchestrator owns state; easier to reason about and debug; avoid making the orchestrator a "god service" (keep domain logic inside participants) |
| **Choreography** | Simple 2-step reactive flows where services emit domain events and react independently | Low coupling initially; becomes an untraceable "pinball machine" with cyclic dependencies as steps grow |

### Non-Negotiable Saga Rules
1. **Classify Every Step:**
   - **Compensatable:** Can be undone via a semantic rollback (e.g., `reserveInventory` → `releaseInventory`).
   - **Pivot Transaction:** The go/no-go point (e.g., `chargeCard`). Once it succeeds, the saga moves forward to completion.
   - **Retriable:** Steps after the pivot that must eventually succeed via idempotent retries (e.g., `sendReceipt`, `provisionLicense`).
2. **Idempotency Keys Everywhere:** Every command and compensating action MUST accept an idempotency key so retries never double-charge or double-compensate.
3. **Semantic Locks / Pending States:** Mark resources as `PENDING` during an in-flight saga to prevent dirty reads or concurrent mutations.

---

## 2. Durable Execution with Temporal

Prefer **Temporal** over ad-hoc BullMQ chains or cron jobs when workflows are long-running (hours/days/months), require human-in-the-loop signals, or need crash-proof Saga compensation.

### Core Temporal Architecture Rules
- **Workflows = Deterministic Orchestration:** Never call non-deterministic APIs (`Date.now()`, `Math.random()`, direct HTTP/DB I/O) inside Workflow code. Use Temporal's deterministic SDK APIs (`workflow.sleep`, `workflow.uuid4`).
- **Activities = Side Effects:** All I/O (DB writes, HTTP calls, payment gateways, emails) lives in idempotent Activities with explicit `startToCloseTimeout` and `retryPolicy` (`nonRetryableErrorTypes` for business validation errors).
- **Saga Compensation in Temporal:** Register each compensating Activity in a local stack as each forward Activity succeeds; on unrecoverable failure, unwind the stack in LIFO order.
- **Signals, Queries & Updates:** Use Signals for external async events (e.g., webhook `payment.confirmed`), Queries for read-only state inspection, and Heartbeats for long-running Activities.
- **Versioning (`patched()` / Worker Versioning):** Never break replay determinism for in-flight workflows when deploying code changes.

---

## 3. Enterprise Integration & DDIA Guardrails

- **Transactional Outbox + CDC/Poller:** Never dual-write to DB and message broker without an Outbox table in the same local DB transaction.
- **Dead Letter Queue (DLQ) & Poison Pill Isolation:** Cap retries with exponential backoff + jitter; route exhausted messages to a DLQ with alerting and replay tooling.
- **Anti-Corruption Layer (ACL):** Isolate external/legacy APIs behind a translator adapter so third-party schemas never leak into the Domain Layer.
- **Data Consistency (DDIA):** Explicitly choose and document **Strong Consistency** vs. **Eventual Consistency (Read-Your-Writes / Monotonic Reads)** per use case; never assume distributed clocks are synchronized.
