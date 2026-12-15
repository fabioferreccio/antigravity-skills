# antigravity-skills Registry

Production-grade public registry of reusable Antigravity Skills — versioned, documented, testable, and installable via npx.

## Stack
- **Language**: TypeScript / Node.js
- **CLI Framework**: Commander
- **Package Manager**: pnpm

## Architecture
This is a monorepo-style skill registry and native Antigravity Plugin (`ferreccio-engineering-suite`).
Skills are located at the repository root in `skills/` (mapped to workspace discovery via `.agents/skills.json`, and exposed to the Antigravity Plugin loader via `.antigravity-plugin/plugin.json`).
Thematic sub-plugin bundles are defined in `config/plugin-bundles.json` and built via `pnpm run plugins:build` (or `pnpm run plugins:build:chatgpt` for ChatGPT/Codex ZIP).
The CLI tool is in `cli/`.

## Governance Rules
The project follows strict governance rules, detailed in `.agents/rules/governance.md`:
- **Language**: User interaction in pt-BR. Internal reasoning and files in English.
- **Code Quality**: Run `pnpm run validate` before committing. SKILL.md requires valid YAML frontmatter (portable core fields + registry `metadata:`). Semantic versioning is mandatory.
- **Security**: No secrets in files. Do not use destructive commands (`rm -rf`, `git push --force`) without explicit approval. Respect `.gitignore`.
- **Documentation**: All skills need a `README.md`, examples in `examples/`, and tests in `tests/`. Descriptions must be in third person.
- **Naming**: Skills must be lowercase, hyphen-separated, and unique.
- **Commits**: Follow Conventional Commits format.

## Commands
- **Install dependencies**: `pnpm install`
- **Validate all skills**: `pnpm run lint`
- **Test skills**: `pnpm test`
