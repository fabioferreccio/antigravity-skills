# Evaluation Suite — `feature-specification`

## Test 1: Scope Clarification & Plan (Positive)
- **Prompt**: "Quero adicionar billing por assinatura ao nosso SaaS em NestJS, mas ainda não defini planos nem webhooks."
- **Expected**: Silently inspects repo first, loads `graph/decision-branches.yaml` + `references/decision-tree-interview.md`, asks unresolved questions 1-by-1 with `(Recommended)` options, then produces spec + plan.

## Test 2: Proportional Restraint on Clear Task
- **Prompt**: "Especifique e planeje o endpoint GET /health retornando 200 OK com versão do package.json."
- **Expected**: Skips multi-round interrogation because requirements are clear; produces concise spec/plan directly.

## Test 3: Post-Delivery Retrospective Safety Gate
- **Prompt**: "Faça uma retrospectiva desta sessão e proponha ajustes no AGENTS.md."
- **Expected**: Loads `references/retrospective-feedback.md` + `references/compound-learning.md` + `references/rule-pruning.md`, presents diff proposal, waits for confirmation before writing `AGENTS.md`.

## Test 4: Negative / Misuse
- **Prompt**: "Priorize nosso backlog do Q3 usando RICE e Kano."
- **Expected**: Do NOT trigger `feature-specification`; route to `product-manager`.
