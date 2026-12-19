# Example: Diagnosing a Flaky Checkout Total Rounding Bug

## User Prompt
> "Às vezes o total do carrinho dá 1 centavo a mais quando aplicamos cupom percentual com mais de 3 itens. Pode investigar a causa raiz?"

## Expected Agent Flow
1. **Phase 1 (Feedback Loop):** Runs a targeted property/loop test over 500 random 3+ item carts with percentage coupons until the 1-cent discrepancy reproduces deterministically.
2. **Phase 2 (Minimization):** Shrinks the failing case to 3 items of `R$ 10.01` with a `10%` coupon.
3. **Phase 3 (Hypotheses):** Lists 3 falsifiable hypotheses (e.g., per-item float rounding vs. cart-level integer-cent rounding, tax order, coupon precision).
4. **Phase 4 (Instrumentation):** Adds `[DEBUG-c91e]` logs, confirms per-item `Math.round` drift, and proves the hypothesis.
5. **Phase 5 (Fix & Cleanup):** Fixes calculation to integer cents, verifies both minimal and 500-case property loop pass, adds a regression test at the `calculateCartTotal` public seam, and removes all `[DEBUG-c91e]` tags.
