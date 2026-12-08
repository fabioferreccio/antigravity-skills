# Decision-Tree Client Interview Protocol (Native Autonomous Grill Engine)

This module gives `scope-architect` full native mastery over iterative client discovery without depending on `/grill-me` or any external skill.

---

## 1. The Golden Rule: Reconnaissance Before Interrogation

Before asking a single question to the human:
1. Check `package.json`, `pyproject.toml`, `go.mod`, `Cargo.toml`, or workspace manifests.
2. Check existing architecture (`src/`, `prisma/schema.prisma`, migrations, design tokens, auth guards, test suites, `AGENTS.md`).
3. **Hard Ban**: NEVER ask *"Which database or framework do you use?"* or *"How is authentication currently implemented?"* if that answer exists in the repository. Instead, state what you found as context when relevant:
   - *Good*: *"Vi que seu projeto já usa Stripe e pedidos com status `PAID`. Quando o cliente pedir reembolso..."*

---

## 2. Adaptive Persona Calibration

Detect the user's profile from vocabulary, role cues, and request framing, and dynamically adapt your questioning style:

| Signal in User Prompt | Detected Mode | Vocabulary & Framing Rule |
|---|---|---|
| Business goals, customer pain, screens, workflows, pricing, operational rules (no code terms) | **Mode A: End-Client / Product Stakeholder** | **Zero technical jargon.** Never ask about "DTOs", "idempotency keys", "webhooks", or "race conditions". Ask about **business outcomes**: *"O que deve acontecer se o cliente clicar duas vezes seguidas?"* — then translate the answer internally into idempotency keys and DB constraints. |
| Mentions endpoints, tables, queues, latency, PRs, clean arch, SDKs, or explicit architecture | **Mode B: Hybrid / Technical Lead** | Combine product intent with architectural trade-offs (consistency vs. latency, sync vs. async, schema evolution, blast radius). |
| Mixed or uncertain | **Mode C: Adaptive Progressive (Default)** | Frame every question around **user/business impact first**, adding a brief parenthetical technical note only when it clarifies trade-offs. |

---

## 3. One-by-One Decision-Tree Traversal Rules

1. **Strictly One Branch at a Time**:
   - Ask **1 question per turn** (use the `ask_question` tool with concrete options whenever available; otherwise ask a single crisp question in PT-BR with lettered options).
   - Exception: Only on the **final confirmation turn**, you may bundle up to 2 minor leaf confirmations together.
2. **Resolve Parent Nodes Before Child Nodes**:
   - Walk top-down through the dependency tree (`Objective & Actors` → `Core Flow & Rules` → `Boundaries & Permissions` → `Failure/Edge Cases` → `Non-Goals & Rollout`).
   - Example: Do NOT ask about "email template layout for manual refund rejection" before asking whether refunds are approved *automatically* or *manually*. If the answer is "100% automatic", that entire branch is pruned!
3. **Mandatory `(Recommended)` First Option**:
   - Every question MUST propose your best product/engineering recommendation as the first option, prefixed with `(Recommended)`, explaining in one short clause *why* it is safer, simpler, or higher-value based on what already exists in the project.
4. **Expose Hidden Assumptions & Edge Cases**:
   - Clients naturally describe only the Happy Path. Proactively probe:
     - **Permissions & Multi-tenancy**: Who can see, trigger, approve, or undo this?
     - **Concurrency & Duplicates**: What happens on double submission or simultaneous edits?
     - **Failure & Compensation**: What happens if an external service, payment, or notification fails mid-way?
     - **Empty, Boundary & Legacy States**: How do existing/old records behave after this change?
     - **Explicit Non-Goals**: What are we intentionally *not* building in this iteration to prevent scope creep?

---

## 4. The 7-Pillar Zero-Ambiguity Rubric (Exit Condition)

Keep walking the decision tree until all 7 pillars below score **CLEAR (0 ambiguity)**:

```
PILLAR                         EXIT CRITERION FOR AI EXECUTION
───────────────────────────────────────────────────────────────────────────────
1. Business Goal & Value       Clear problem statement and measurable definition of done.
2. Actors & Permissions        Every role/persona and exact authorization boundary defined.
3. End-to-End Happy Path       Trigger → inputs → validations → state transitions → outputs.
4. Edge Cases & Failure Modes  Timeouts, duplicates, invalid states, partial failures, limits.
5. Data & Integration Impact   New/modified entities, legacy data handling, external contracts.
6. Explicit Out-of-Scope       Boundaries locked so AI agents neither under-build nor over-engineer.
7. Verification & Acceptance   Concrete scenarios testable automatically and/or visually.
```

### Anti-Endless-Loop Guardrail
- Stop interviewing immediately once all 7 pillars are resolved.
- Never ask cosmetic or micro-implementation questions that engineering best practices already dictate (e.g., folder naming already established in the repo, standard HTTP status codes, basic input sanitization). Decide those autonomously during Phase 3 and document them in the plan.
