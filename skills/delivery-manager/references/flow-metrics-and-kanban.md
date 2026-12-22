# Flow Metrics, Evolutionary Kanban & Delivery Predictability

Actionable delivery reference distilled from *Actionable Agile Metrics* (Vacanti), *Kanban* (Anderson), *Accelerate* (Forsgren/Humble/Kim), *Scrum* (Sutherland), *PMBOK 7* (PMI), and *The Mythical Man-Month* (Brooks).

---

## 1. The 4 Essential Flow Metrics (Vacanti)
1. **Work In Progress (WIP):** Count of started, unfinished items. *Rule:* Cap WIP per column/team to expose bottlenecks and stop context switching.
2. **Cycle Time:** Elapsed time from started (`In Progress`) to finished (`Done`). Use **85th percentile** as the team's **Service Level Expectation (SLE)** (e.g., *"85% of items finish in <= 6 days"*).
3. **Throughput:** Count of completed items per unit of time (e.g., items/week). Primary input for Monte Carlo forecasting.
4. **Work Item Age:** How long an *in-progress* item has been open. *Leading indicator:* Flag any item exceeding 50%–70% of the 85th-percentile SLE during standup before it blows the forecast.

---

## 2. Evolutionary Kanban & Explicit Policies (Anderson)
- **Visualize End-to-End Flow:** Include wait states (`Ready for Review`, `Ready for QA`, `Waiting Deploy`) so queues become visible.
- **Explicit Entry/Exit Policies:** Define clear pull criteria between columns (e.g., PR approved + CI green before pulling into QA).
- **Classes of Service:** Differentiate *Expedite* (strict WIP=1), *Fixed Date*, *Standard*, and *Intangible* (tech debt) so urgent work doesn't starve planned value.

---

## 3. Forecasting, Brooks's Law & DORA Alignment
- **Monte Carlo Over Story Points:** Simulate future completion dates from historical Throughput rather than summing subjective hour/point estimates.
- **Brooks's Law (*Mythical Man-Month*):** Adding engineers to a late, tightly coupled project increases communication overhead (`n(n-1)/2`) and delays delivery further. Instead: cut scope, decouple seams, or remove blockers.
- **DORA Alignment (*Accelerate*):** Pair flow metrics with Deployment Frequency, Lead Time for Changes, CFR, and MTTR to ensure fast flow doesn't degrade production stability.
