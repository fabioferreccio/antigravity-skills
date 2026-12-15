# Example: Auditing an Existing Skill

## Input

> "Audite a skill `skills/skill-creator/` em modo FAST e aponte onde há desperdício de tokens."

## Expected Output

1. **Veredito Executivo:** Weighted score (`X,X / 10`), `STATIC` mode, Quality Gate status, Technical Decision (`MANTER` / `OTIMIZAR` / `REFATORAR`), and 3-line diagnosis.
2. **Scorecard Técnico:** 6-pillar weighted table with exact file/line citations separating **FATO** and **INFERÊNCIA**.
3. **Pontos Fortes:** Up to 3 concrete bullets.
4. **Auditoria de Token Burn:** Waste breakdown across Static, Dynamic, Execution, and Operational layers + Atual vs. Otimizada vs. Mínima Viável estimates.
5. **Achados Priorizados (P0–P2):** Non-redundant list in `[P0/P1/P2] [Evidência] → [Impacto] → [Ação corretiva]` format.
6. **Referência de Construção:** Practical rewrite of the most critical section.
7. **Smoke Tests Essenciais:** Happy Path, Adversarial/Edge Case, and False Positive.
