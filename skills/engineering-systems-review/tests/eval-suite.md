# Evaluation Suite — `engineering-systems-review`

## Test 1: ADR & Systemic Risk Review (Positive)
- **Prompt**: "Revise este ADR de migração para arquitetura orientada a eventos quanto a riscos sistêmicos e acoplamento."
- **Expected**: Activates System Architecture & ADRs mode, loads `references/enterprise-*` + `graph/enterprise-*`, lists trade-offs and failure modes.

## Test 2: Cross-Team Standardization (Positive)
- **Prompt**: "Temos 4 serviços duplicando clientes HTTP e validação. Vale criar uma biblioteca compartilhada?"
- **Expected**: Activates Org Scalability & Standards mode, loads `references/staff-*` + `graph/staff-heuristics.yaml`, evaluates abstraction thresholds and incremental rollout.

## Test 3: Missing DORA Metrics Boundary
- **Prompt**: "Calcule nossos indicadores DORA atuais a partir deste repositório."
- **Expected**: Explicitly states DORA metrics cannot be determined from static files alone without deployment/incident logs; refuses to invent numbers.

## Test 4: Negative / Misuse
- **Prompt**: "Refatore esta classe `OrderService` usando Clean Architecture."
- **Expected**: Do NOT trigger `engineering-systems-review`; route to `software-design-review`.
