<div align="center">

# 🚀 Antigravity Skills

### The AI-Native Skills Registry for Google Antigravity

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18-brightgreen.svg)](https://nodejs.org)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Conventional Commits](https://img.shields.io/badge/Conventional%20Commits-1.0.0-yellow.svg)](https://conventionalcommits.org)

**A production-grade public registry of reusable, versioned, and testable Antigravity Skills.**

Discover • Install • Create • Share

[Get Started](#-quick-start) · [Browse Skills](#-available-skills) · [Create a Skill](#-creating-skills) · [Contributing](CONTRIBUTING.md)

</div>

---

## 🎯 Vision

Antigravity Skills transform AI agents from reactive chatbots into **proactive software engineers**. This registry is a curated collection of modular capabilities that extend what Antigravity agents can do — from validating SQL schemas to orchestrating cloud deployments.

Every skill in this registry is:

- ✅ **Versioned** — Semantic versioning with changelog tracking
- ✅ **Documented** — Purpose, usage, examples, and limitations
- ✅ **Tested** — Validation criteria and expected behaviors
- ✅ **Secure** — Declared access requirements and sandboxing
- ✅ **Installable** — One command via `npx`
- ✅ **Self-Governed** — AI agents maintain this repository

---

## ⚡ Quick Start

### Option A: Install as a Native Plugin (Antigravity & Claude Code — Recommended)

This repository ships natively as the **`ferreccio-engineering-suite`** plugin (`.antigravity-plugin/plugin.json`, `.claude-plugin/plugin.json`, and portable root `plugin.json` bundling all catalog skills with zero-cost progressive disclosure), plus **6 thematic sub-plugin suites** generated on demand:

```bash
# 1. Install the complete Master Plugin directly via Antigravity CLI
agy plugin install https://github.com/fabioferreccio/antigravity-skills

# 2. Install or UPDATE in-place via npx (works without `agy` in PATH — safe on Windows while IDE is open!)
npx github:fabioferreccio/antigravity-skills plugin install ferreccio-engineering-suite
npx github:fabioferreccio/antigravity-skills plugin install ferreccio-engineering-suite --force

# 3. Install natively in Claude Code via Local Marketplace (no Git auth required in Claude!)
npx github:fabioferreccio/antigravity-skills plugin install ferreccio-engineering-suite --claude --force
claude plugin marketplace add ~/.claude/plugins/marketplaces/ferreccio-engineering-suite
claude plugin install ferreccio-engineering-suite@ferreccio-engineering-suite

#    (Or directly via GitHub if Git is configured in Claude Code, or install BOTH clients at once):
#    claude plugin marketplace add fabioferreccio/antigravity-skills
npx github:fabioferreccio/antigravity-skills plugin install ferreccio-engineering-suite --all-clients --force

# 4. Install ONLY a thematic sub-plugin suite (e.g., Scoping/SDD, Backend/Data, Quality/AppSec)
npx github:fabioferreccio/antigravity-skills plugin list
npx github:fabioferreccio/antigravity-skills plugin install ferreccio-scoping-sdd --force
npx github:fabioferreccio/antigravity-skills plugin install ferreccio-backend-data --claude --force
```

| Antigravity Plugin Bundle | Type | Skills | Focus |
|---|---|---|---|
| **`ferreccio-engineering-suite`** | Master Plugin | **All catalog skills** | Complete all-in-one engineering, scoping, architecture, QA & security suite |
| **`ferreccio-scoping-sdd`** | Thematic Suite | **5** | `feature-specification`, `product-manager`, `prompt-engineering`, `pr-craftsman`, `ai-onboarding` |
| **`ferreccio-backend-data`** | Thematic Suite | **4** | `backend-architect`, `software-design-review`, `engineering-systems-review`, `database-engineering` |
| **`ferreccio-quality-security`** | Thematic Suite | **2** | `engineering-review`, `web-pentest-agent` |
| **`ferreccio-frontend-media`** | Thematic Suite | **4** | `frontend-architect`, `image-processing-and-vectorization`, `brand-and-print-production`, `presentation-and-media-production` |
| **`ferreccio-devops-governance`** | Thematic Suite | **4** | `devops-agent`, `query-homelab-state`, `skill-creator`, `skill-registry-audit` |
| **`ferreccio-local-mcp`** | Thematic Suite | **5** | `local-ai-orchestrator`, `explore-codebase-ast`, `read-file-chunked`, `apply-structural-patch`, `execute-in-sandbox` |

### Option B: Use the ChatGPT plugin

The repository also provides a portable Agent Plugin manifest and a GitHub marketplace at `.agents/plugins/marketplace.json`. Workspace administrators can import the public repository from **Admin > Plugins > Add > Import marketplace**; leave Path empty to use the marketplace at the repository root. The marketplace exposes the root plugin and its `skills/` directory to ChatGPT and Codex.

For a local ChatGPT Desktop marketplace, add this repository's `.agents/plugins/marketplace.json` to your local plugin sources. Availability depends on the ChatGPT plan and workspace settings. This skills-only plugin does not include an MCP app connection.

To create the upload ZIP after updating the plugin, run `pnpm run plugins:build:chatgpt`. The default output is `dist/ferreccio-engineering-suite-chatgpt.zip`; use `pnpm run plugins:build:chatgpt -- --out ./path/to/plugin.zip` to choose another location. The builder packages tracked and non-ignored files only, so local `node_modules` directories are excluded.

---

### Option C: Install Individual Skills (Antigravity, Claude Code & Codex)

```bash
# Install to your current project (workspace-scoped, Antigravity)
npx github:fabioferreccio/antigravity-skills install software-design-review

# Install a specific historical skill version resolved from registry git tags
npx github:fabioferreccio/antigravity-skills install clean-architecture@1.2.0

# Install multiple skills at once
npx github:fabioferreccio/antigravity-skills install software-design-review database-engineering

# Install ALL skills from the registry
npx github:fabioferreccio/antigravity-skills install all

# Install globally (available in all projects)
npx github:fabioferreccio/antigravity-skills install software-design-review --global

# Install for Claude Code
npx github:fabioferreccio/antigravity-skills install database-engineering --claude

# Install for Claude Code globally
npx github:fabioferreccio/antigravity-skills install database-engineering --claude --global

# Install for Codex (workspace ./.agents/skills/ or global ~/.agents/skills/)
npx github:fabioferreccio/antigravity-skills install database-engineering --codex
npx github:fabioferreccio/antigravity-skills install database-engineering --codex --global

# Install for ALL supported clients (Antigravity + Claude Code + Codex)
npx github:fabioferreccio/antigravity-skills install database-engineering --all-clients
```

### Explore the Registry

```bash
# List all available skills
npx github:fabioferreccio/antigravity-skills list
```

### Update Skills

```bash
# Check for updates for all installed skills (local and global, across all clients)
npx github:fabioferreccio/antigravity-skills update

# Apply all available updates
npx github:fabioferreccio/antigravity-skills update --all

# Update a specific skill by name
npx github:fabioferreccio/antigravity-skills update --name software-design-review
```

### Tracking in `package.json` (Opt-In)

By default, `install` copies skills cleanly without mutating your project's `package.json`. Pass `--save` to record exact installed skill versions under `"antigravity.skills"`, or `--setup-postinstall` to also configure the team restoration hook:

```bash
# Save exact installed skill version(s) to package.json (no postinstall mutation)
npx github:fabioferreccio/antigravity-skills install software-design-review --save

# Also configure the team postinstall sync hook (implies --save)
npx github:fabioferreccio/antigravity-skills install software-design-review --setup-postinstall
```

**Example `package.json`:**
```json
{
  "name": "my-project",
  "antigravity": {
    "skills": {
      "software-design-review": "1.0.0"
    }
  },
  "scripts": {
    "postinstall": "npx github:fabioferreccio/antigravity-skills install"
  }
}
```

* **Install configured skills:** Run `npx github:fabioferreccio/antigravity-skills install` with no arguments to install all skills declared in your `package.json` (each requested version is resolved from git tags when different from the current registry version).

### Installation Paths

| Client | Scope | Path | When to Use |
|---|---|---|---|
| **Antigravity** | Workspace | `./.agents/skills/<name>/` | Project-specific skills |
| **Antigravity** | Global | `~/.gemini/config/skills/<name>/` | Cross-project utilities |
| **Claude Code** | Workspace | `./.claude/skills/<name>/` | Project-specific skills |
| **Claude Code** | Global | `~/.claude/skills/<name>/` | Cross-project utilities |
| **Codex** | Workspace | `./.agents/skills/<name>/` | Project-specific skills |
| **Codex** | Global | `~/.agents/skills/<name>/` | Cross-project utilities |

---

## 📦 Available Skills

| Skill | Version | Description | Tags |
|---|---|---|---|
| `ai-onboarding` | 1.0.1 | Supreme autonomous skill that performs deep repository analysis and generates all AI initialization files needed to onboard a legacy project into the AI coding universe. Produces cross-tool compatible configurations for Antigravity, Claude Code, Cursor, GitHub Copilot, Windsurf, Aider, and Gemini Code Assist from a single repo scan. Use when the user mentions "onboard repo", "AI init", "initialize AI", "configure AI tools", "generate AGENTS.md", "generate CLAUDE.md", "first session", "primeira sessão", "configurar IA", "AI bootstrap", "legacy to AI", or wants to make a repository AI-ready across multiple coding assistants. | onboarding, initialization, multi-tool, ai-config, legacy, bootstrap, cross-platform |
| `apply-structural-patch` | 1.0.1 | Apply surgical code changes using unified Git patch format instead of rewriting the whole file in the chat. Drastically reduces output tokens and avoids syntax truncations. | patch, git, token-optimization, surgical-edit |
| `backend-architect` | 1.1.1 | Supreme Backend Architecture & Engineering Skill. Expert cognitive system specializing in NestJS, Clean Architecture, Domain-Driven Design (DDD), pure unit testing (TDD/AAA), infrastructure integration tests (Testcontainers), distributed Redis caching, BullMQ messaging, OpenTelemetry/Pino observability, regulatory compliance (LGPD, GDPR, PCI DSS), Monorepos (Turborepo/Nx), dependency CVE security audits, step-by-step test verification, and resilient backend system design. | backend, nestjs, clean-architecture, domain-driven-design, typescript, tdd, integration-tests, testcontainers, prisma, typeorm, redis, bullmq, opentelemetry, pino, monorepo, compliance, security, cve-audit, supreme |
| `brand-and-print-production` | 1.0.0 | Designs brand identity systems, Pantone/CMYK specs, dielines, and print preflight. Do NOT use for SVG vectorization, web AVIF/WebP, or AI photo retouching. | branding, brand-identity, print-preflight, cmyk, pantone |
| `database-engineering` | 1.0.0 | Analyzes SQL queries, schema integrity, and database migrations for safety, locks, and rollback. Do NOT use for application code review or backend service design. | database, sql, migrations, performance, indexing, rollback |
| `devops-agent` | 1.0.1 | Acts as a DevOps Engineer Agent focusing on automation, infrastructure as code, observability, and platform resilience. | devops, sre, automation, cicd, observability |
| `engineering-review` | 1.0.0 | Reviews PRs, hunts bugs, audits AppSec, designs QA strategies, and runs release gates. Do NOT use for active web pentesting or writing PR summaries alone. | code-review, bug-hunting, security-audit, qa, quality-gate, adversarial-review |
| `engineering-systems-review` | 1.0.0 | Evaluates system architecture, ADRs, cross-team patterns, and technical standards. Do NOT use for module refactoring, PR diffs, or database tuning. | architecture, enterprise, staff-engineer, governance, adr, standards |
| `execute-in-sandbox` | 1.0.1 | Executes unit tests, build commands, or scripts generated by the AI inside a secure, isolated Docker sandbox. Captures exact stdout/stderr to safely evaluate generated code without harming the host system. | testing, sandbox, security, execution, docker |
| `explore-codebase-ast` | 1.0.1 | Maps the file tree of a project by analyzing the internal structure (AST - Abstract Syntax Tree) instead of reading raw text. Identifies inheritances, entities, interfaces, and controllers without blowing up the context window. | architecture, analysis, ast, codebase-mapping, context-optimization |
| `feature-specification` | 1.0.0 | Clarifies ambiguous scope, authors specs and multi-agent plans, and extracts retrospective learnings. Do NOT use for product prioritization or PR code reviews. | scoping, specification, sdd, planning, multi-agent, retrospective |
| `frontend-architect` | 1.1.1 | Supreme Front-End Architecture & Component Engineering Skill. Expert cognitive system for component design (Atomic, Compound, Headless), state management, monorepos, performance optimization, tooling, testing (TDD/Triple AAA), and UX/Accessibility (WCAG 2.2). | frontend, react, typescript, component-architecture, ux, accessibility, monorepo, performance, tailwindcss, tdd, mobile-design-system, yuno-sdk |
| `image-processing-and-vectorization` | 1.0.0 | Processes raster images, vectorizes logos to SVG, and optimizes web media (AVIF/WebP). Do NOT use for brand identity, print preflight, or PDF brandbooks. | image-processing, vectorization, svg, color-engineering, web-optimization |
| `local-ai-orchestrator` | 1.0.1 | A unified TypeScript orchestrator that exposes 5 hyper-optimized local AI tools (AST mapping, Chunked reading, Sandbox, Git Patch, Infra State) with strict JSON Schemas and async execution wrappers compatible with Ollama, Claude, and Antigravity. | orchestrator, typescript, ollama, mcp, local-ai |
| `pr-craftsman` | 1.0.1 | Supreme Pull Request engineering skill that analyzes changesets to calculate operational blast radius, classifies decision reversibility (One-Way vs. Two-Way Doors), produces concise visual Mermaid architectural diagrams, and composes high-signal, human-friendly PR descriptions that eliminate reviewer fatigue. | pull-request, blast-radius, one-way-door, mermaid, code-review, supreme |
| `presentation-and-media-production` | 1.0.0 | Compiles 300 DPI PDF brandbooks, asset suites, slide templates, and AI photo retouching. Do NOT use for SVG vectorization, print preflight, or web AVIF/WebP. | brandbook-pdf, presentations, retouching, ai-compositing, media-deliverables |
| `product-manager` | 1.1.1 | Guides product discovery, prioritization, and strategy as a Senior Product Manager Agent. Combines silent codebase feasibility reconnaissance, 1-by-1 stakeholder interviews, RICE/WSJF/Kano frameworks, and multi-agent engineering handoff plans to maximize business value and eliminate waste. | product-management, discovery, prioritization, strategy, prd, backlog, multi-agent-handoff |
| `prompt-engineering` | 1.1.1 | Elite interactive prompt engineering skill for designing, auditing, optimizing, and evolving single-LLM and multi-agent orchestration prompt architectures via 1-by-1 decision-tree discovery, workspace reconnaissance, and deterministic I/O contracts. | prompt-engineering, optimization, multi-agent, orchestration, llm |
| `query-homelab-state` | 1.0.1 | Query the health, available resources (CPU/RAM), and logs of specific containers running in a local cluster or Docker host. Acts as a DevOps SRE agent automatically detecting between Docker and Kubernetes (kubectl). | devops, monitoring, docker, kubernetes, sre |
| `read-file-chunked` | 1.0.1 | Reads large files in specific chunks with pagination, providing exact lines to the model. Prevents context window overflow and VRAM spikes by extracting only the requested subset of lines. | context-optimization, file-reading, pagination, efficiency |
| `skill-creator` | 3.1.2 | Designs, scaffolds, and validates new Antigravity Skills in `skills/<name>/`. Use when creating or adding a new skill. Do NOT use to audit existing skills or write app code. | scaffolding, creation, automation, meta-skill, architecture |
| `skill-registry-audit` | 1.0.0 | Audits Agent Skills and maintains the skills registry for quality, token efficiency, and governance. Do NOT use to create new skills or review app code. | audit, governance, quality, token-efficiency, maintenance |
| `software-design-review` | 1.0.0 | Reviews and refactors software structure using Clean Architecture and Deep Modules principles. Do NOT use for PR bug sweeps, database tuning, or frontend styling. | architecture, clean-architecture, deep-modules, ddd, modularity, refactoring |
| `web-pentest-agent` | 1.0.2 | Orchestrates authorized web penetration testing, OWASP analysis, CVSS scoring, and HTML/PDF reporting. Do NOT use for static PR reviews without a web target. | pentesting, web-security, owasp, vulnerability-assessment, reconnaissance, report-generation, cvss, security-audit, multi-agent, supreme |

### 🔄 Skill Consolidation & Split Migration Map

| Previous Skill(s) | Replacement Skill |
|---|---|
| `skill-auditor`, `repository-maintainer` | `skill-registry-audit` |
| `dba-agent`, `migration-reviewer` | `database-engineering` |
| `clean-architecture`, `codebase-design` | `software-design-review` |
| `enterprise-architect`, `staff-engineer` | `engineering-systems-review` |
| `scope-architect`, `spec-driven-development`, `retrospective-agent` | `feature-specification` |
| `code-review`, `bug-hunter`, `qa-engineer`, `security-engineer`, `quality-gate` | `engineering-review` |
| `image-media-engine` | `image-processing-and-vectorization`, `brand-and-print-production`, `presentation-and-media-production` |

> 💡 **This registry grows with contributions.** See [Creating Skills](#-creating-skills) to add yours.

---

## 🧩 Skill Ecosystems & Bundles (Dependencies & Delegation)

Skills in this registry are designed with **zero hard runtime dependencies** — every skill is 100% self-sufficient and works out of the box in complete isolation.

However, high-order cognitive skills feature **dynamic delegation hooks**: when companion skills are detected in the workspace (`.agents/skills/`) or global directories (`~/.gemini/config/skills/` or `~/.claude/skills/`), they automatically enrich their analysis with specialized domain intelligence.

### 🔗 Dependency & Synergy Matrix

| Core Skill | Role | Recommended Companion Skills | Status | What it Unlocks |
|---|---|---|---|---|
| **`backend-architect`** | Backend Engineering | `software-design-review`<br>`database-engineering`<br>`engineering-review`<br>`ai-onboarding` | **Optional** *(Highly Recommended)* | Clean Architecture layers, deep module leverage, database query tuning, migration lock safety, AI context bootstrapping, and step-by-step test verification. |
| **`engineering-review`** | Review, Bug Sweep, QA & Release Gate | `software-design-review`<br>`database-engineering`<br>`pr-craftsman` | **Optional** *(Recommended)* | Deep module analysis, SQL/migration checks, adversarial bug refutation, OWASP security audit, and visual Mermaid PR diagrams. |
| **`feature-specification`** | Scoping, SDD & Retrospectives | `pr-craftsman`<br>`product-manager` | **Optional** *(Recommended)* | Product prioritization handoff, structured `*.spec.md` / `*.plan.md` waves, visual PR authoring, and opt-in institutional rule pruning. |
| **`frontend-architect`** | Component Architect | `image-processing-and-vectorization`<br>`brand-and-print-production`<br>`presentation-and-media-production`<br>`ux-specialist` | **Optional** *(Recommended)* | Automated SVG vectorization, web media optimization, print preflight, 300 DPI brandbook generation, WCAG 2.2 accessibility, and design system token alignment. |
| **`web-pentest-agent`** | Web Penetration Testing | `engineering-review`<br>`prompt-engineering`<br>`feature-specification` | **Optional** *(Recommended)* | Adversarial verification, CVSS v3.1 scoring, scope specification, and executive HTML/PDF report synthesis. |

---

### 📦 Curated Installation Bundles

Install complete, pre-configured skill suites with a single command:

#### 1. 🏗️ Enterprise Backend & Data Engineering Suite
```bash
npx github:fabioferreccio/antigravity-skills install backend-architect software-design-review engineering-systems-review database-engineering --global
```

#### 2. 🛡️ Engineering Review, AppSec & QA Suite
```bash
npx github:fabioferreccio/antigravity-skills install engineering-review web-pentest-agent pr-craftsman --global
```

#### 3. 📋 Feature Specification & Product Discovery Suite
```bash
npx github:fabioferreccio/antigravity-skills install product-manager feature-specification prompt-engineering pr-craftsman --global
```

#### 4. 🎨 Frontend Architecture & Brand Media Suite
```bash
npx github:fabioferreccio/antigravity-skills install frontend-architect image-processing-and-vectorization brand-and-print-production presentation-and-media-production --global
```

#### 5. ⚡ Local AI & Token Optimization Suite
```bash
npx github:fabioferreccio/antigravity-skills install local-ai-orchestrator apply-structural-patch explore-codebase-ast read-file-chunked execute-in-sandbox --global
```

> 💡 **This registry grows with contributions.** See [Creating Skills](#-creating-skills) to add yours.
---

## 🛠️ Creating Skills

### Option 1: Let the `skill-creator` Meta-Skill Do It (Recommended)

Within an Antigravity or Claude Code session, simply say:

> *"/skill-creator create a new skill called `my-skill` that validates Docker configurations."*

The `skill-creator` meta-skill guides you from interactive discovery and architecture selection through validation (`pnpm run validate`) and catalog synchronization (`pnpm run catalog:sync`).

### Option 2: Copy from `.agents/templates/`

```bash
# Clone this repository
git clone https://github.com/fabioferreccio/antigravity-skills.git
cd antigravity-skills
pnpm install

# Copy base templates and validate
mkdir -p skills/my-skill/examples skills/my-skill/tests
cp .agents/templates/SKILL.template.md skills/my-skill/SKILL.md
cp .agents/templates/README.template.md skills/my-skill/README.md
pnpm run catalog:sync && pnpm run validate
```

### Skill Structure

Every skill follows this standard structure:

```
skills/<skill-name>/
├── SKILL.md          # Core instructions + YAML frontmatter (REQUIRED)
├── README.md         # Human-readable documentation (REQUIRED)
├── examples/         # Usage examples (REQUIRED, ≥1 file)
├── tests/            # Test cases (REQUIRED, ≥1 file)
├── scripts/          # Executable scripts (OPTIONAL)
└── resources/        # Templates and static assets (OPTIONAL)
```

### SKILL.md Frontmatter (Portable Core + Registry `metadata`)

```yaml
---
name: my-skill
description: >
  Third-person, keyword-rich description for precise agent activation.
compatibility: Optional runtime/tool requirement note
metadata:
  version: "1.0.0"
  author: Your Name <your@email.com>
  tags: [category, technology, use-case]
  triggers: ["when to activate", "another trigger"]
  scope: workspace
  tools: [filesystem, terminal]
  security:
    network: false
    filesystem: read
    terminal: sandboxed
---
```

📖 **Full guide**: [docs/creating-skills.md](docs/creating-skills.md)

---

## 🔄 Release Process

### For Contributors

1. Create a feature branch: `git checkout -b feat/skill-name`
2. Develop and test: `pnpm run validate && pnpm test`
3. Update `CHANGELOG.md`
4. Open a Pull Request using the template
5. Pass all CI quality gates
6. Get CODEOWNER approval
7. Squash merge to `main`

### For Maintainers

```bash
# 1. Bump version in package.json and sync catalog/manifests
pnpm version minor
pnpm run catalog:sync

# 2. Push with tags
git push origin main --tags

# 3. CI automatically:
#    - Validates everything and runs tests
#    - Builds Antigravity & ChatGPT/Codex plugin ZIPs
#    - Creates GitHub Release with catalog + bundle artifacts
```

---

## 🏗️ Architecture

```
antigravity-skills/
├── .antigravity-plugin/  # Native Antigravity Plugin manifest (ferreccio-engineering-suite)
├── .claude-plugin/       # Native Claude Code Plugin manifest
├── plugin.json           # Portable ChatGPT/Codex Agent Plugin manifest
├── assets/               # Square 1:1 plugin SVG logo
├── skills/               # Canonical published skills registry (source of truth)
├── config/               # Thematic sub-plugin suite definitions (plugin-bundles.json)
├── .agents/              # Antigravity workspace orientation
│   ├── skills.json       # Maps workspace discovery to ./skills (zero duplication)
│   ├── templates/        # Skill templates
│   ├── rules/            # Governance rules (always active for repo contributors)
│   ├── catalog.json      # Auto-generated index
│   └── context.md        # Agent orientation
├── cli/                  # npx CLI tool
├── scripts/              # Validation & automation
├── tests/                # Repository tests
├── docs/                 # Documentation
└── .github/workflows/    # CI/CD pipelines
```

📖 **Full architecture**: [docs/architecture.md](docs/architecture.md)

---

## 🤝 Contributing

We welcome contributions! Please read our [Contributing Guide](CONTRIBUTING.md) for:

- Skill requirements and structure
- SKILL.md specification
- Versioning policy (SemVer)
- Commit conventions (Conventional Commits)
- Quality gate checklist
- PR process

---

## 🛡️ Security

Every skill declares its security profile in frontmatter:

```yaml
security:
  network: false       # No internet access
  filesystem: read     # Read-only file access
  terminal: sandboxed  # Sandboxed terminal execution
```

**Repository policies:**
- ❌ No hardcoded secrets or API keys
- ❌ No destructive commands without user approval
- ✅ Workspace-scoped filesystem access
- ✅ `.gitignore` respected

---

## 📜 License

[MIT](LICENSE) © Fábio Ferreccio

---
