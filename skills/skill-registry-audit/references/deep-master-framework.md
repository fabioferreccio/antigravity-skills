# Deep / Master Edition Audit Framework

Load this reference **only** when the user requests a **DEEP**, **Master Edition**, or **Comparative** audit.

## 1. Expanded Audit Modes

Combine up to three modes and declare each explicitly:
- **STATIC AUDIT:** File/instruction inspection, dependency analysis, deterministic metrics (`inspect-skill.mjs`), risk identification.
- **DYNAMIC AUDIT:** Real execution of scripts, `npm run validate`, and runtime smoke tests.
- **COMPARATIVE AUDIT:** Baseline model without skill vs. current skill vs. optimized skill vs. equivalent market alternatives (via web search when available; if unavailable, state explicitly that market competitiveness was not fully validated).

## 2. Promise-to-Implementation Matrix (Dimension 1)

Map every documented promise against actual implementation:

| Promised Capability | Implementation | Evidence | Status (`Verified` / `Implemented` / `Partial` / `Missing` / `Unknown`) | Impact |
| :--- | :--- | :--- | :--- | :--- |

Report separately:
- **Implementation coverage** (%)
- **Validation coverage** (%)
- **Verified capability coverage** (%)

## 3. Confidence & Production Readiness Gates

Report separately (never confuse confidence with technical quality):
- Percentage of files inspected, capabilities verified, tests executed, and overall confidence.
- **Production Readiness:**
  - `READY`: Sufficient implementation + execution evidence, zero unresolved P0 risks.
  - `CONDITIONALLY READY`: Functional implementation with limited runtime validation or manageable P1/P2 issues.
  - `NOT READY`: Unresolved P0 functional, architectural, reliability, or security blockers.
  - `UNVERIFIED`: Insufficient evidence to establish operational readiness.

## 4. 13-Section Master Report Structure

Present in Brazilian Portuguese in this exact order:
1. **Veredito Executivo** (Weighted score, Classification, Audit mode, Production readiness, Confidence level, 3-line diagnosis)
2. **Scorecard Técnico** (6-pillar weighted table with evidence)
3. **Inventário e Arquitetura** (Structure, dependencies, responsibilities)
4. **Promessa vs. Entrega** (Matrix + separated coverage metrics)
5. **Auditoria de Tokens e Contexto** (4-layer burn + Current vs. Optimized vs. Minimal Viable)
6. **Tooling e Automação** (Existing, missing, redundant, responsibility allocation)
7. **Segurança e Confiabilidade** (Trust boundaries, autonomy, loop caps, severity table)
8. **Benchmark de Mercado** (Zero-shot baseline + real alternatives; never conflate Skills, MCPs, and Frameworks)
9. **Pontos Fortes e Fracos** (Max 5 strengths + 5 weaknesses)
10. **Achados Priorizados (P0–P2)** (Unique IDs, zero duplication: `| ID | Prioridade | Evidência | Impacto | Ação Corretiva |`)
11. **Blueprint de Refatoração** (Representative rewrite of the most critical section)
12. **Smoke Tests Executáveis** (Exactly 3: Happy Path, Edge/Adversarial, False Positive — with input, expected behavior, acceptance & failure criteria)
13. **Decisão Técnica Final + 12 Perguntas**

## 5. 12-Question Final Decision Framework

Answer each explicitly (`Sim` / `Parcialmente` / `Não` + 1-line evidence):
1. Does the Skill fulfill its promises?
2. Is its triggering mechanism precise?
3. Is its architecture technically sound?
4. Does it waste tokens?
5. Is context managed efficiently?
6. Are its tools sufficient?
7. Are deterministic operations properly automated?
8. Is it secure and reliable?
9. Does it provide meaningful value beyond a native frontier model?
10. Is it competitive with relevant alternatives?
11. Does its complexity justify its benefits?
12. Should it be maintained, optimized, refactored, rebuilt, or replaced?

Conclude with: **ESTADO ATUAL**, **POTENCIAL**, and **DECISÃO TÉCNICA** (`MANTER` | `OTIMIZAR` | `REFATORAR` | `RECONSTRUIR` | `SUBSTITUIR`) + top 3 highest-ROI actions.
