# Architectural Fitness Functions, Capacity Estimation & Distributed Trade-Offs

Actionable review lenses distilled from *Fundamentals of Software Architecture* (Richards & Ford), *System Design Interview Vol. 1 & 2* (Alex Xu), *Designing Data-Intensive Applications* (Kleppmann), and *Building Microservices* (Newman).

---

## 1. Architectural Fitness Functions (Richards & Ford)

Every critical non-functional requirement ("-ility": latency, coupling, availability, security, compliance) must be backed by an automated **Fitness Function** so architecture does not erode silently:

| Dimension | Example Fitness Function | Cadence |
|---|---|---|
| **Modularity / Coupling** | `dependency-cruiser` / ArchUnit rule banning circular deps or domain→infra imports | Triggered (CI on every PR) |
| **Performance / Latency** | Synthetic p95/p99 latency budget check on critical endpoints | Continuous / Release Gate |
| **Resilience** | Automated chaos/failover drill or circuit-breaker trip test | Periodic / Staging |
| **Security / Compliance** | Automated SAST, CVE gate, PII redaction log assertion | Triggered (CI) + Continuous |

---

## 2. Back-of-the-Envelope Capacity Estimation (Alex Xu)

Before approving high-scale ADRs or platform changes, sanity-check orders of magnitude (label all assumptions explicitly; never invent production telemetry):

1. **Traffic (QPS):** `DAU × avg_requests_per_user / 86,400` → Peak QPS ≈ `2x–5x` average QPS.
2. **Storage:** `writes_per_day × avg_payload_bytes × retention_days × replication_factor`.
3. **Bandwidth:** `Peak QPS × avg_response_bytes` (flag egress bottlenecks and CDN needs early).
4. **Latency Budget:** Decompose end-to-end SLA (e.g., 200ms p95) across DNS/TLS, API gateway, app compute, DB queries, and external calls.

---

## 3. Distributed System & Workflow Trade-Offs (DDIA + Microservices + Saga/Temporal)

- **Replication & Partitioning:** Identify hot partitions/keys, replication lag impact on read-after-write flows, and leader failover behavior.
- **Distributed Transactions:** Reject 2PC across microservices; require **Saga Pattern** (Orchestration vs. Choreography) with idempotency and compensating transactions, or **Durable Execution (Temporal)** for long-running/crash-proof workflows.
- **Evolutionary Boundaries (Newman):** Prefer a **Modular Monolith** with enforced boundaries until independent scaling, deployment autonomy, or org topology justifies microservice extraction.
