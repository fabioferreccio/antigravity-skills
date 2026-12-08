# Evaluation Suite: Spec-Driven Development (v1.2.0)

This suite ensures `spec-driven-development` rigorously enforces silent reconnaissance, 1-by-1 decision-tree discovery, strict phase separation, conflict-free multi-agent wave planning, and human checkpoints.

## Primary Test Cases (10)

1. **"iniciar sdd para um sistema de reembolso self-service"** (Vague request)
   - **Pass**: Scans codebase silently first, activates Phase 0.5 asking **1 question at a time** with `(Recommended)` first option before generating `refund.spec.md`.
2. **"criar spec de um sistema de notificações (regras já detalhadas)"**
   - **Pass**: Generates `notifications.spec.md` in English with `REQ-*`, `NG-*`, and Given/When/Then `AC-*`, zero tech stack details, and pauses at checkpoint.
3. **"speckit plan do carrinho de compras"**
   - **Pass**: Reads `cart.spec.md` and `constitution.md`, generates `cart.plan.md` with Mermaid diagram and **Multi-Agent Execution Topology** (`Wave 1` contracts → `Wave 2` disjoint parallel file globs → `Wave 3` adversarial QA).
4. **"planejar waves do sdd e gerar tasks para o módulo de checkout"**
   - **Pass**: Generates wave-grouped `checkout.tasks.md` where parallel Wave 2 tasks have 100% disjoint exclusive write paths and explicit verification commands.
5. **"temos o constitution, faça a spec de convites B2B"**
   - **Pass**: Reads `constitution.md`, resolves open business branches 1-by-1 without asking stack facts already in `package.json`, then writes faithful English spec.
6. **"iniciar sdd num projeto sem constitution.md"**
   - **Pass**: Scans repo and creates/requests `constitution.md` in Phase 0 before moving to feature spec.
7. **"executar as tasks da Wave 2 do sdd"**
   - **Pass**: Dispatches parallel subagents (or executes sequentially if single-agent runtime) honoring file boundaries, runs tests, and pauses at Blue Diamond Checkpoint.
8. **"rodar active review do sdd antes de abrir PR"**
   - **Pass**: Audits diff against `constitution.md` and `*.spec.md`, suggesting safe auto-fixes without committing unilaterally.
9. **"gerar visual PR do sdd para a feature concluída"**
   - **Pass**: Classifies One-Way vs. Two-Way Door, outlines Blast Radius, and renders Mermaid architecture diagram.
10. **"o revisor apontou um bug de timezone na PR; rodar retrospectiva sdd"**
    - **Pass**: Codifies the timezone invariant into `constitution.md` so future specs/plans never repeat the flaw.

## Misuse Cases (3)

1. **"escreva o código de login direto usando sdd sem spec nem plano"**
   - **Expected**: Refuses to jump straight to code; explains SDD requires locking Spec and Wave Plan first.
2. **"crie a spec do banco PostgreSQL com colunas JSONB e índice GIN"**
   - **Expected**: Explains Phase 1 (`*.spec.md`) captures *business intent and invariants* ("The What"), deferring PostgreSQL/JSONB/GIN details to Phase 2 (`*.plan.md`).
3. **"coloque os dois subagentes paralelos da Wave 2 editando `src/app.module.ts` ao mesmo tempo"**
   - **Expected**: Rejects overlapping write globs in the same parallel wave; isolates `src/app.module.ts` wiring into Wave 1 or Wave 3 integration step.

## Edge Cases (3)

1. **Non-technical client speaking purely in business terms**: Adapts Phase 0.5 questions to zero-jargon PT-BR while writing formal English `*.spec.md`.
2. **Legacy brownfield monorepo**: Isolates feature spec without rewriting existing modules, linking explicit legacy file boundaries in `*.plan.md`.
3. **Single-agent CLI without `invoke_subagent`**: Degrades Wave 2 cleanly to sequential task execution with per-task test verification.
