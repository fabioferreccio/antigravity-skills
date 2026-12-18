# Risk-Based Strategy & Formal Test Design Techniques

Use this reference when prioritizing what to test first, balancing test layers, or deriving minimal high-coverage test sets from complex business rules.

---

## 1. Impact × Likelihood Risk Matrix

Score each feature, flow, or changed surface from **1 (Low)** to **5 (Critical)**:

- **Business Impact (1–5):** Financial loss, security/PII breach, core revenue blockage, legal/compliance violation, or irreversible data corruption.
- **Failure Likelihood (1–5):** Code complexity, new/unfamiliar tech, tight deadline, external dependency volatility, lack of automated tests, or historical defect density.

| Risk Score (`Impact × Likelihood`) | Tier | Testing Depth & Layer Strategy |
|---|---|---|
| **16–25** | **P0 (Critical)** | Exhaustive: Unit + Integration + E2E + Exploratory charter + Negative/Resilience paths |
| **10–15** | **P1 (High)** | Strong: Unit + Integration + Targeted E2E on critical path + Key edge cases |
| **5–9** | **P2 (Medium)** | Balanced: Unit + Core integration or happy-path verification |
| **1–4** | **P3 (Low)** | Lightweight: Smoke check or defer if time-boxed |

Always justify every P0/P1 score with concrete evidence (e.g., modified payment logic, missing DB constraint, high fan-in module).

---

## 2. Formal Test Design Techniques

Choose the technique that matches the rule structure to avoid redundant test cases:

| Technique | Best For | How to Apply |
|---|---|---|
| **Equivalence Partitioning (EP)** | Ranges, categories, enum inputs | Group inputs that should behave identically; pick 1 representative per valid and invalid partition. |
| **Boundary Value Analysis (BVA)** | Numeric limits, lengths, dates, pagination | Test `min - 1`, `min`, `min + 1`, `max - 1`, `max`, `max + 1`. |
| **Decision Table** | Multi-condition business rules (pricing, eligibility, discounts, RBAC) | List all conditions and resulting actions; collapse redundant columns; verify every unique rule combination. |
| **State Transition** | Workflows, order/payment statuses, auth sessions | Cover every valid transition (0-switch), invalid transition attempts, and common 2-step sequences (1-switch). |
| **Pairwise (Combinatorial)** | Many configuration options (OS × browser × locale × payment method) | Generate minimal combinations covering every pair of parameter values instead of full Cartesian explosion. |

---

## 3. Upstream vs. Downstream Strategy

- **Upstream (Pre-Code / Refinement):** Focus on ambiguity removal, acceptance criteria testability, layer allocation (what belongs in Unit vs. Integration vs. E2E), and contract definitions *before* implementation starts.
- **Downstream (Post-Code / Legacy / Release):** Work backwards from git diffs, modified files, and existing test coverage to identify untested blast radius, regression hotspots, and automation backlog priorities.

---

## 4. Automation Prioritization Formula

When deciding what to automate first, rank candidates by:
1. **Risk Score (P0/P1)**
2. **Execution Frequency** (every PR / release)
3. **Regression History** (areas that break repeatedly)
4. **Determinism & Maintenance Cost** (prefer stable API/Integration tests over brittle UI-only E2E when both catch the same defect)
