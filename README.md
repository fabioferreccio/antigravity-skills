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

<!-- AUTO-GENERATED:BUNDLES-TABLE:START -->
| Antigravity Plugin Bundle | Type | Skills | Focus |
|---|---|---|---|
| **`ferreccio-engineering-suite`** | Master Plugin | **All 34 catalog skills** | Complete software engineering, autonomous scoping, modular design review, security, and QA suite. |
| **`ferreccio-scoping-sdd`** | Thematic Suite | **7** | `ai-onboarding`, `feature-specification`, `interactive-tutor`, `pr-craftsman`, `product-manager`, `prompt-engineering`, `session-handoff` |
| **`ferreccio-backend-data`** | Thematic Suite | **4** | `backend-architect`, `database-engineering`, `engineering-systems-review`, `software-design-review` |
| **`ferreccio-quality-security`** | Thematic Suite | **4** | `bug-diagnosis`, `engineering-review`, `qa-exploratory-testing`, `web-pentest-agent` |
| **`ferreccio-frontend-media`** | Thematic Suite | **5** | `brand-and-print-production`, `frontend-architect`, `image-processing-and-vectorization`, `presentation-and-media-production`, `product-design-ux` |
| **`ferreccio-devops-governance`** | Thematic Suite | **6** | `devops-agent`, `docs-architecture`, `issue-triage`, `query-homelab-state`, `skill-creator`, `skill-registry-audit` |
| **`ferreccio-local-mcp`** | Thematic Suite | **5** | `apply-structural-patch`, `execute-in-sandbox`, `explore-codebase-ast`, `local-ai-orchestrator`, `read-file-chunked` |
<!-- AUTO-GENERATED:BUNDLES-TABLE:END -->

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

<!-- AUTO-GENERATED:SKILLS-TABLE:START -->
### 🧭 Scoping, Product & Productivity

| Skill | Version | Description | Tags |
|---|---|---|---|
| `ai-onboarding` | 1.2.0 | Performs forensic repository analysis and generates enforceable AI rules and configs for Antigravity, Claude Code, Codex, and Cursor. Do NOT use for app feature design. | onboarding, initialization, multi-tool, ai-config |
| `feature-specification` | 1.3.0 | Clarifies ambiguous scope, authors specs and multi-agent plans, and extracts retrospective learnings. Do NOT use for product prioritization or PR code reviews. | scoping, specification, sdd, planning |
| `interactive-tutor` | 1.0.0 | Runs stateful multi-session interactive tutoring workspaces with verified resources, ZPD learning records, and retrieval-practice lessons. Do NOT use for quick Q&A or app docs. | learning, pedagogy, tutoring, onboarding |
| `pr-craftsman` | 1.2.0 | Analyzes git diffs to calculate blast radius, classify One-Way vs. Two-Way Doors, and draft visual PR summaries. Do NOT use for full bug/security code reviews. | pull-request, blast-radius, one-way-door, mermaid |
| `product-manager` | 2.0.0 | Guides field discovery, product behavior design, vertical value slicing, SemVer release planning, and engineering handoffs. Do NOT use for code reviews or coding. | product-management, discovery, field-research, product-thinking |
| `prompt-engineering` | 1.4.0 | Refines any prompt as a hybrid pre-prompt and designs single-LLM or multi-agent prompt architectures using modern techniques. Do NOT use for app code reviews or feature specs. | prompt-engineering, pre-prompt, meta-prompting, context-engineering |
| `session-handoff` | 1.0.0 | Packages active conversations into ephemeral, redacted handoff briefs and guides phase-boundary context hygiene. Do NOT use for writing feature specs or PR summaries. | handoff, context-hygiene, productivity, session-transfer |

### 🏗️ Backend, Architecture & Data

| Skill | Version | Description | Tags |
|---|---|---|---|
| `backend-architect` | 1.4.0 | Designs NestJS, Clean Architecture, and DDD backend modules with TDD, Redis/BullMQ, and observability. Do NOT use for standalone SQL tuning or frontend architecture. | backend, nestjs, clean-architecture, domain-driven-design |
| `database-engineering` | 1.2.0 | Analyzes SQL queries, schema integrity, and database migrations for safety, locks, and rollback. Do NOT use for application code review or backend service design. | database, sql, migrations, performance |
| `engineering-systems-review` | 1.2.0 | Evaluates system architecture, ADRs, cross-team patterns, and technical standards. Do NOT use for module refactoring, PR diffs, or database tuning. | architecture, enterprise, staff-engineer, governance |
| `software-design-review` | 1.2.0 | Reviews and refactors software structure using Clean Architecture and Deep Modules principles. Do NOT use for PR bug sweeps, database tuning, or frontend styling. | architecture, clean-architecture, deep-modules, ddd |

### 🛡️ Quality, Debugging & Security

| Skill | Version | Description | Tags |
|---|---|---|---|
| `bug-diagnosis` | 1.0.0 | Isolates and root-causes live bugs and perf regressions via deterministic repro loops, minimization, and falsifiable hypotheses. Do NOT use for static PR reviews. | debugging, root-cause-analysis, bug-diagnosis, performance |
| `engineering-review` | 1.3.0 | Reviews PRs, hunts bugs, audits AppSec, designs QA strategies, and runs release gates. Do NOT use for active web pentesting or writing PR summaries alone. | code-review, bug-hunting, security-audit, qa |
| `qa-exploratory-testing` | 1.2.0 | Designs exploratory test charters, risk-based test matrices, formal test-design cases, and E2E/visual failure triage. Do NOT use for static code reviews or unit-test scaffolding. | qa, exploratory-testing, heuristics, risk-based-testing |
| `web-pentest-agent` | 1.1.0 | Orchestrates authorized web penetration testing, OWASP analysis, CVSS scoring, and HTML/PDF reporting. Do NOT use for static PR reviews without a web target. | pentesting, web-security, owasp, vulnerability-assessment |

### 🎨 Frontend, UX & Brand Media

| Skill | Version | Description | Tags |
|---|---|---|---|
| `brand-and-print-production` | 1.0.0 | Designs brand identity systems, Pantone/CMYK specs, dielines, and print preflight. Do NOT use for SVG vectorization, web AVIF/WebP, or AI photo retouching. | branding, brand-identity, print-preflight, cmyk |
| `frontend-architect` | 1.4.0 | Architects accessible frontend components, state management, monorepos, and TDD suites (WCAG 2.2). Do NOT use for SVG vectorization or backend API design. | frontend, react, typescript, component-architecture |
| `image-processing-and-vectorization` | 1.0.0 | Processes raster images, vectorizes logos to SVG, and optimizes web media (AVIF/WebP). Do NOT use for brand identity, print preflight, or PDF brandbooks. | image-processing, vectorization, svg, color-engineering |
| `presentation-and-media-production` | 1.0.0 | Compiles 300 DPI PDF brandbooks, asset suites, slide templates, and AI photo retouching. Do NOT use for SVG vectorization, print preflight, or web AVIF/WebP. | brandbook-pdf, presentations, retouching, ai-compositing |
| `product-design-ux` | 1.2.0 | Guides UX discovery, multi-path ideation, navigable code prototyping, and user research synthesis. Do NOT use for React/CSS engineering or print/brand assets. | product-design, ux-discovery, ideation, prototyping |

### ⚙️ DevOps, Triage & Governance

| Skill | Version | Description | Tags |
|---|---|---|---|
| `devops-agent` | 1.2.0 | Designs CI/CD pipelines, IaC, observability, and platform resilience workflows. Do NOT use for read-only container status checks or Docker test sandboxes. | devops, sre, automation, cicd |
| `docs-architecture` | 1.0.0 | Designs single-home documentation sites with acyclic learning graphs and automated CI verification checks. Do NOT use for interactive tutoring or PR descriptions. | documentation, docs-as-code, information-architecture, ci-checks |
| `issue-triage` | 1.0.0 | Triages incoming issues and external PRs via state machine, redundancy and out-of-scope checks, and durable Agent Briefs. Do NOT use for PR summaries or PRDs. | triage, issues, pull-requests, maintainer |
| `query-homelab-state` | 1.0.1 | Queries read-only container health, CPU/RAM metrics, and truncated logs via Docker or kubectl. Do NOT use for CI/CD pipeline design or mutating infrastructure. | devops, monitoring, docker, kubernetes |
| `skill-creator` | 3.4.0 | Designs, scaffolds, and validates new Antigravity Skills in `skills/<name>/`. Use when creating or adding a new skill. Do NOT use to audit existing skills or write app code. | scaffolding, creation, automation, meta-skill |
| `skill-registry-audit` | 1.2.0 | Audits Agent Skills and maintains the skills registry for quality, token efficiency, and governance. Do NOT use to create new skills or review app code. | audit, governance, quality, token-efficiency |

### ⚡ Local AI & Token Optimization

| Skill | Version | Description | Tags |
|---|---|---|---|
| `apply-structural-patch` | 1.0.1 | Applies surgical code edits via unified Git patches instead of full file rewrites. Do NOT use when native file-edit tools already handle the change cleanly. | patch, git, token-optimization, surgical-edit |
| `execute-in-sandbox` | 1.1.0 | Runs unit tests, builds, or scripts in an isolated read-only Docker sandbox with timeouts. Do NOT use for live container inspection or non-Docker hosts. | testing, sandbox, security, execution |
| `explore-codebase-ast` | 1.0.1 | Maps project AST hierarchies (classes, interfaces, controllers) without loading full files. Do NOT use when native workspace symbol/search tools suffice. | architecture, analysis, ast, codebase-mapping |
| `local-ai-orchestrator` | 1.0.1 | Packages 5 local AI tools (AST, chunked read, Docker sandbox, patch, infra state) as TypeScript JSON Schemas. Do NOT use for general app architecture or cloud deploys. | orchestrator, typescript, ollama, mcp |
| `read-file-chunked` | 1.0.1 | Reads specific line ranges of large files via pagination to avoid context overflow. Do NOT use when native line-range file reading tools already work directly. | context-optimization, file-reading, pagination, efficiency |

### 📦 Other Skills

| Skill | Version | Description | Tags |
|---|---|---|---|
| `ai-engineer` | 1.0.0 | Architects end-to-end AI and ML systems (RAG, evals, fine-tuning, model routing, guardrails, and drift monitoring). Do NOT use for standalone prompt rewriting or CRUD APIs. | ai-engineering, llm-systems, rag, evals |
| `delivery-manager` | 1.0.0 | Optimizes software delivery flow, predictability, Kanban/Scrum/PMBOK 7 practices, and DORA metrics. Do NOT use for people management or product discovery. | delivery-management, kanban, agile-metrics, predictability |
| `engineering-manager` | 1.0.0 | Guides engineering leadership, 1:1s, career growth, team topologies, and empowered product teams. Do NOT use for sprint flow metrics or code reviews. | engineering-management, leadership, team-topologies, empowered-teams |
<!-- AUTO-GENERATED:SKILLS-TABLE:END -->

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
