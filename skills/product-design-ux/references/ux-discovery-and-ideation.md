# UX Discovery & Multi-Path Ideation

## 1. Bet-Size Calibration

Scale design ceremony proportionally to the risk and blast radius of the initiative:

| Bet Size | UX Discovery Depth | Ideation Depth | Validation Target |
|---|---|---|---|
| **Small (S)** | Quick CSD check; confirm existing constraints & edge states | 2 lightweight paths; fast convergence | Peer critique or async walkthrough |
| **Medium (M)** | Full CSD Matrix + actor/journey map + core friction points | 2–3 distinct paths with explicit trade-off matrix | Interactive prototype + targeted user check |
| **Large (L)** | Deep CSD + multi-actor journey + cross-surface constraints | 3 structurally different paths + hypothesis per path | Navigable prototype + structured usability test |

---

## 2. `ux-discovery` — CSD Matrix & Journey Mapping

Before sketching any interface, map what is known vs. assumed:
- **Certainties (FACT):** Verified from analytics, support tickets, codebase, or prior research (cite source).
- **Suppositions (ASSUMPTION):** Beliefs the team holds that must be validated before irreversible engineering work.
- **Doubts (OPEN):** Unanswered questions that block flow decisions — resolve them 1-by-1 via `ask_question`.

Map the **End-to-End User Journey** across: Trigger → Core Action → Waiting/Async States → Error/Recovery → Completion.

---

## 3. `ux-ideation` — Multi-Path Proposal

Never present a single unchallenged layout. Propose **2 to 3 structurally different UX paths**:
1. **Path A (Lowest Friction / Minimal Build):** Fastest to ship, reuses existing patterns, explicit limitations.
2. **Path B (Balanced / Recommended):** Optimal trade-off between user clarity, accessibility, and engineering cost.
3. **Path C (Ideal / High-Leverage):** Best long-term UX if the team accepts higher scope/cost.

For every path, state:
- **Traceability:** Which discovery finding or user pain it solves.
- **Trade-Off:** What it optimizes for and what risk it introduces.
- **Mandatory Edge States:** Empty, Loading, Error, Permission-Denied, and Mobile/Small-Viewport behavior.
