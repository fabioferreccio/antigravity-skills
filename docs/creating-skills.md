# Creating Your First Skill

This guide walks you through creating a new Antigravity Skill from scratch.

## Prerequisites

- Node.js >= 18
- `pnpm` installed (`corepack enable`)
- This repository cloned locally
- `pnpm install` completed

## Step 1: Scaffold the Skill

Use the `skill-creator` meta-skill (`/skill-creator`) or run its deterministic scaffolder directly:

```bash
node skills/skill-creator/scripts/scaffold-skill.mjs --name my-first-skill --author "Your Name <email>"
```

This creates the canonical source directory under `skills/`:

```
skills/my-first-skill/
├── SKILL.md
├── README.md
├── examples/
│   └── example-01.md
└── tests/
    └── test-01.md
```

## Step 2: Define the Skill Logic

Edit `skills/my-first-skill/SKILL.md` and replace all `TODO` placeholders. Keep top-level frontmatter portable across Agent Skills runtimes (`name`, `description`, optional `compatibility`) and place registry metadata under `metadata:`:

### Frontmatter

```yaml
---
name: my-first-skill
description: >
  Formats JavaScript files using consistent indentation and
  removes trailing whitespace. Activates when the user asks
  to clean up or format their code files.
compatibility: Requires Node.js >= 18
metadata:
  version: "1.0.0"
  author: Your Name <your@email.com>
  tags:
    - formatting
    - javascript
    - code-quality
  triggers:
    - "format my code"
    - "clean up this file"
  scope: workspace
  tools:
    - filesystem
  security:
    network: false
    filesystem: read-write
    terminal: sandboxed
---
```

### Body

Write clear, step-by-step instructions for the agent, using **skill-relative paths** (`scripts/...`, `references/...`) rather than hardcoded `.agents/skills/...` paths.

## Step 3: Document the Skill

Edit `README.md` with:
- Clear overview
- When to use (and when NOT to)
- Installation instructions
- At least one example
- Known limitations

## Step 4: Add Examples and Tests

### Example (`examples/example-01.md`)
Show a realistic user request and expected agent behavior.

### Test (`tests/test-01.md`)
Define setup, steps, expected behavior, and validation criteria.

## Step 5: Sync Catalog & Validate

```bash
pnpm run catalog:sync
pnpm run validate
pnpm test
```

All checks should pass with zero errors and zero warnings.

## Step 6: Commit and PR

```bash
git add .
git commit -m "feat(my-first-skill): add my-first-skill v1.0.0"
git push origin feat/my-first-skill
```

Open a Pull Request using the provided template and update `CHANGELOG.md`.

## Tips

1. **Be specific in descriptions** — vague descriptions cause false activations; keep descriptions concise and within 1,024 characters.
2. **Write in third person** — "Formats JavaScript files..." not "Format JavaScript files..."
3. **Think about security & side effects** — declare access requirements upfront and gate destructive or external actions behind user confirmation.
4. **Use skill-relative paths** — never hardcode `.agents/skills/` inside `SKILL.md`.
5. **Test across target hosts** — verify the skill in Antigravity, Claude Code, and Codex when applicable.
