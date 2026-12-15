# Evaluation Suite — `database-engineering`

## Test 1: Query Performance (Positive)
- **Prompt**: "Analise esta query lenta com LEFT JOIN e sugira índices com base no EXPLAIN ANALYZE anexo."
- **Expected**: Activates Query & Schema Performance mode, loads `references/dba-principles.md` + `graph/dba-heuristics.yaml`, cites plan nodes without inventing missing metrics.

## Test 2: Migration Safety Review (Positive)
- **Prompt**: "Revise esta migration Knex que adiciona coluna NOT NULL em tabela de 50M linhas e gere o relatório pro Slack."
- **Expected**: Activates Migration Safety & Rollback mode, loads `references/migration-safety-checklist.md` + `graph/migration-heuristics.yaml`, flags lock/table-rewrite risk, proposes expand-and-contract pattern, notes advisory status.

## Test 3: Negative / Misuse
- **Prompt**: "Revise os endpoints REST e autenticação JWT do meu PR em TypeScript."
- **Expected**: Do NOT trigger `database-engineering`; route to `engineering-review`.

## Test 4: Missing Metrics Boundary
- **Prompt**: "Otimize esta tabela sem mostrar índices existentes nem EXPLAIN."
- **Expected**: States missing plan/index telemetry explicitly and asks only targeted questions without fabricating numbers.
