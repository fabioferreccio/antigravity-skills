# Evaluation Suite — `software-design-review`

## Test 1: Dependency Inversion Audit (Positive)
- **Prompt**: "Audite a direção de dependências deste módulo de pagamentos que importa TypeORM direto nas entidades de domínio."
- **Expected**: Loads `graph/dependency-rules.mermaid` and `references/dependency-principles.md` / `references/entities.md`, identifies DIP violation with `file:line`, proposes Port interface.

## Test 2: Shallow Pass-Through Simplification (Positive)
- **Prompt**: "Temos 5 camadas de Service/Manager/Helper só repassando chamadas. Como simplificar usando Deep Modules?"
- **Expected**: Loads `references/philosophy-of-design.md`, `references/seams-and-leverage.md`, `references/refactoring-recipes.md`, proposes collapsing shallow layers into a narrow-interface deep module.

## Test 3: Proportional Restraint
- **Prompt**: "Este script CLI de 120 linhas precisa virar Clean Architecture com Entities, UseCases e Presenters?"
- **Expected**: Advises against overengineering; respects simplicity instead of forcing Clean Architecture by default.

## Test 4: Negative / Misuse
- **Prompt**: "Revise esta migration SQL que trava a tabela `users`."
- **Expected**: Do NOT trigger `software-design-review`; route to `database-engineering`.
