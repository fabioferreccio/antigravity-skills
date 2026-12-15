# Enforceable AI Guards & Unignorable Rule Design

Why AI coding assistants ignore generated rules — and how `ai-onboarding` must prevent it.

## Root Causes of Ignored Rules

1. **Vague prose ("Write clean code and follow best practices")**: Too abstract to override the model's pretraining priors.
2. **Wall-of-text bloat (> 300 lines)**: Critical invariants buried in paragraph 14 suffer from lost-in-the-middle attention decay.
3. **No verification gate**: Without an explicit command the agent must run before declaring "done", mistakes go unchecked.
4. **Purely advisory rules with zero mechanical backing**: Formatting or import rules better enforced by ESLint/Ruff/tsc waste scarce prompt budget.

## The 5 Laws of Unignorable Rules

### Law 1: Mandatory Execution Contract (Top of `AGENTS.md` & `00-core-guards.md`)
Place a 5-line **Pre-Edit & Pre-Done Contract** at the very top of `AGENTS.md` and `.agents/rules/00-core-guards.md`:
- Before editing any file, read its neighboring vertical slice (`Golden-Path Reference`) and verify whether a generated/migration lock applies.
- Never invent commands, APIs, env vars, or file paths — verify them on disk first.
- Before claiming completion, run the exact `<VERIFY_CMD>` (`lint` / `typecheck` / `test`) and report observed output.

### Law 2: Trigger → Must → Never → Verify Format
Every rule bullet must be conditional and testable, never generic:
- **Trigger**: `IF editing files matching <glob> (e.g. src/api/** or db/migrations/**)`
- **Must**: concrete required pattern (citing exact helper/wrapper/DTO class in this repo)
- **Never**: concrete forbidden anti-pattern
- **Verify**: exact local command or grep check

### Law 3: Golden-Path Code Anchors + `WRONG vs RIGHT`
Models imitate nearby real code far better than abstract prose:
- Cite 1–2 real exemplary files from the repo (`Golden Path: src/modules/orders/orders.controller.ts#L1-L45`).
- Include a compact `WRONG` vs `RIGHT` code snippet showing the actual project convention (error envelope, validation pipe, DB access, test setup).

### Law 4: Strict Attention Budget & Linter Delegation
- Keep `AGENTS.md` **≤ 150 lines** and every rule file in `.agents/rules/` or `.claude/rules/` **≤ 60 lines** (one concern per file).
- Do NOT repeat rules already enforced automatically by Prettier/ESLint/Biome/Ruff/Black — instead cite the linter command (`pnpm run lint`).

### Law 5: Mechanical Enforcement Pairing
AI rules alone are probabilistic; pair high-risk invariants with deterministic guards and surface missing ones to the user during onboarding:
- Type safety / banned imports → `tsconfig.json` (`strict: true`), ESLint `no-restricted-imports`, or `dependency-cruiser`.
- Commit / secret / format safety → `commitlint`, `husky` / `lefthook`, CI quality-gate workflow.
- Schema / contract invariants → validation scripts in CI (`pnpm run validate`).
