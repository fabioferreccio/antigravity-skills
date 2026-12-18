# Example: Exploratory Charter & E2E Triage

## Scenario 1 — Exploratory Test Charter for a Checkout Endpoint

**User Prompt:**
> "Crie um charter de testes exploratórios para o novo endpoint `POST /v1/orders/:id/refund` antes do deploy."

**Expected Behavior:**
1. Activates `heuristics` mode and loads `references/heuristics-catalog.md`.
2. Selects 3 targeted lenses: `API-Contract`, `State-Transitions`, and `Concurrency-MultiUser`.
3. Outputs prioritized scenarios (P0–P3) covering:
   - **P0 (`State-Transitions`):** Refunding an `UNPAID`, `CANCELLED`, or already `REFUNDED` order; partial refund exceeding remaining balance.
   - **P0 (`Concurrency-MultiUser`):** Two simultaneous refund requests with the same or different idempotency keys.
   - **P1 (`API-Contract`):** Cross-tenant IDOR (refunding another customer's order), missing auth, negative/zero refund amount, malformed currency.
4. Tags observed code checks as **FACT** and unverified assumptions as **INFERENCE**, marking missing specs as `not provided`.

---

## Scenario 2 — Failing E2E Test Triage

**User Prompt:**
> "O teste E2E `checkout-pix.spec.ts` começou a falhar em staging com `Expected 'Pago', received 'Confirmado'`. Descubra se é bug ou mudança intencional."

**Expected Behavior:**
1. Activates `e2e-triage` mode and loads `references/e2e-and-visual-triage.md`.
2. Inspects recent git history for the checkout UI/i18n files.
3. Classifies the failure as **Intended Feature Change** (with exact commit SHA and `file:line` **FACT**) or **Product Bug**, without modifying files until approved.
