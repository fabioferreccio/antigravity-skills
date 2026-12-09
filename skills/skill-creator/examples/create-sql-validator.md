# Example: Creating a SQL Schema Validator Skill (v3.0.0)

## User Request

> "Create a skill that validates SQL schema files against naming conventions and best practices."

## Expected Agent Behavior

### Phase 1: Adaptive Discovery (1-by-1 Decision-Tree Interview)

The agent explores the repo silently first, then asks one question at a time in Portuguese with a `(Recommended)` option until all design branches are resolved:

```text
Q1: Quais frameworks/ORMs essa skill deve cobrir?
- (Recommended) Raw SQL + Prisma + Knex
- Apenas Raw SQL
- Apenas Prisma
```

*(Continues 1-by-1 only for unresolved branches: unacceptable failures, scope, target triggers.)*

### Phase 2: Skill Fit Test

```text
✅ Skill Fit Test PASSED:
  - Repeated workflow: Yes (> 3x/week on PRs)
  - Saves time: Yes (> 5 min per migration review)
  - Reduces errors: Yes (> 10% manual error rate on lock/naming checks)
```

### Phase 3: Architecture & Deterministic Scaffolding

The Context Loading Graph matches `Level 3+` → loads `references/architecture-and-levels.md` and skims 1 peer Reviewer skill in `skills/`. Then runs:

```bash
node skills/skill-creator/scripts/scaffold-skill.mjs --name sql-validator --level 3 --scope workspace
```

Creates:

```text
skills/sql-validator/
├── SKILL.md
├── README.md
├── examples/
│   └── basic-usage.md
├── tests/
│   └── eval-suite.md
└── scripts/
```

### Phase 4: Content Authoring & Quality Gate (max 2 revisions)

Populates lean `SKILL.md` (< 200 lines, `< 200 chars` description with `Do NOT use for...`), `README.md`, `examples/`, `tests/eval-suite.md` (Happy Path, Adversarial, False Positive), and `scripts/validate-schema.py`.

```text
Quality Gate:
  ✅ Precise triggering (positive + negative boundaries, < 200 chars)
  ✅ Token-efficient (SKILL.md < 200 lines)
  ✅ Deterministic work in scripts/
  ✅ Trust boundaries & capped retry loops
  ✅ Expert-grade utility on day 1
```

### Phase 5: Validation (max 2 retries)

```bash
npm run validate:structure
npm run validate:frontmatter
npm run validate -- --duplicates
npm run catalog:sync
```

### Phase 6: Finalization

Updates `CHANGELOG.md` and root `README.md` ("Available Skills" table), then presents the summary in Portuguese:

```text
## ✅ Skill Created

Name:         sql-validator
Version:      1.0.0
Architecture: Reviewer / Auditor (Level 3)
Scope:        workspace
Path:         skills/sql-validator/

Files:   ✅ SKILL.md  ✅ README.md  ✅ examples/  ✅ tests/  ✅ scripts/
Checks:  ✅ validate:structure  ✅ validate:frontmatter  ✅ duplicates  ✅ catalog:sync

Triggers (ranked):
  1. "Validate SQL schema files against naming conventions and lock safety"
  2. "Review database migration for naming and index best practices"
  3. "Check SQL schema compliance"

Next: review diff → git commit -m "feat(sql-validator): add sql-validator v1.0.0"
```
