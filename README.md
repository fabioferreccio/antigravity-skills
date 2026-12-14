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
| **`ferreccio-scoping-sdd`** | Thematic Suite | **7** | `scope-architect`, `spec-driven-development`, `product-manager`, `prompt-engineering`, `pr-craftsman`, `retrospective-agent`, `ai-onboarding` |
| **`ferreccio-backend-data`** | Thematic Suite | **7** | `backend-architect`, `clean-architecture`, `codebase-design`, `enterprise-architect`, `staff-engineer`, `dba-agent`, `migration-reviewer` |
| **`ferreccio-quality-security`** | Thematic Suite | **6** | `quality-gate`, `code-review`, `bug-hunter`, `qa-engineer`, `security-engineer`, `web-pentest-agent` |
| **`ferreccio-frontend-media`** | Thematic Suite | **4** | `frontend-architect`, `image-processing-and-vectorization`, `brand-and-print-production`, `presentation-and-media-production` |
| **`ferreccio-devops-governance`** | Thematic Suite | **5** | `devops-agent`, `query-homelab-state`, `skill-creator`, `skill-auditor`, `repository-maintainer` |
| **`ferreccio-local-mcp`** | Thematic Suite | **5** | `local-ai-orchestrator`, `explore-codebase-ast`, `read-file-chunked`, `apply-structural-patch`, `execute-in-sandbox` |

### Option B: Use the ChatGPT plugin

The repository also provides a portable Agent Plugin manifest and a GitHub marketplace at `.agents/plugins/marketplace.json`. Workspace administrators can import the public repository from **Admin > Plugins > Add > Import marketplace**; leave Path empty to use the marketplace at the repository root. The marketplace exposes the root plugin and its `skills/` directory to ChatGPT and Codex.

For a local ChatGPT Desktop marketplace, add this repository's `.agents/plugins/marketplace.json` to your local plugin sources. Availability depends on the ChatGPT plan and workspace settings. This skills-only plugin does not include an MCP app connection.

To create the upload ZIP after updating the plugin, run `pnpm run plugins:build:chatgpt`. The default output is `dist/ferreccio-engineering-suite-chatgpt.zip`; use `pnpm run plugins:build:chatgpt -- --out ./path/to/plugin.zip` to choose another location. The builder packages tracked and non-ignored files only, so local `node_modules` directories are excluded.

---

### Option C: Install Individual Skills (Antigravity, Claude Code & Codex)

```bash
# Install to your current project (workspace-scoped, Antigravity)
npx github:fabioferreccio/antigravity-skills install clean-architecture

# Install a specific historical skill version resolved from registry git tags
npx github:fabioferreccio/antigravity-skills install clean-architecture@1.2.0

# Install multiple skills at once
npx github:fabioferreccio/antigravity-skills install clean-architecture dba-agent

# Install ALL skills from the registry
npx github:fabioferreccio/antigravity-skills install all

# Install globally (available in all projects)
npx github:fabioferreccio/antigravity-skills install clean-architecture --global

# Install for Claude Code
npx github:fabioferreccio/antigravity-skills install migration-reviewer --claude

# Install for Claude Code globally
npx github:fabioferreccio/antigravity-skills install migration-reviewer --claude --global

# Install for Codex (workspace ./.agents/skills/ or global ~/.agents/skills/)
npx github:fabioferreccio/antigravity-skills install migration-reviewer --codex
npx github:fabioferreccio/antigravity-skills install migration-reviewer --codex --global

# Install for ALL supported clients (Antigravity + Claude Code + Codex)
npx github:fabioferreccio/antigravity-skills install migration-reviewer --all-clients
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
npx github:fabioferreccio/antigravity-skills update --name clean-architecture
```

### Tracking in `package.json` (Opt-In)

By default, `install` copies skills cleanly without mutating your project's `package.json`. Pass `--save` to record exact installed skill versions under `"antigravity.skills"`, or `--setup-postinstall` to also configure the team restoration hook:

```bash
# Save exact installed skill version(s) to package.json (no postinstall mutation)
npx github:fabioferreccio/antigravity-skills install clean-architecture --save

# Also configure the team postinstall sync hook (implies --save)
npx github:fabioferreccio/antigravity-skills install clean-architecture --setup-postinstall
```

**Example `package.json`:**
```json
{
  "name": "my-project",
  "antigravity": {
    "skills": {
      "clean-architecture": "1.2.1"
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
| `bug-hunter` | 1.2.1 | Supreme autonomous skill that performs a comprehensive, multi-agent codebase sweep to identify concrete bugs AND structurally audit existing tests. It uses an adversarial verification process to refute false positives for bugs, and evaluates test effectiveness, fragility, and coverage gaps, generating a highly detailed, dual-dashboard markdown report. | auditing, bug-hunting, test-quality, multi-agent, adversarial-review, quality-assurance, cybersecurity |
| `clean-architecture` | 1.2.1 | Expert cognitive system for designing and refactoring systems using Clean Architecture. Enforces strict dependency rules and modularity through a reference-based knowledge system. | architecture, clean-code, domain-driven-design, modularity, deep-modules, cqrs, error-handling, contracts |
| `code-review` | 1.4.2 | Elite polyglot code review system that analyzes MRs/PRs, branches, or individual files across any language and framework, producing severity-classified findings with file:line anchors and posting inline comments on GitHub, GitLab, or Bitbucket via MCP, CLI, or generated scripts. Use this skill whenever the user asks for any kind of code review, in any language or phrasing — "review my code", "revisa meu código", "revisa o MR/PR", "review this PR", "pode revisar", "review before merge", "revisa meu branch" — or pastes a GitHub/GitLab/Bitbucket MR/PR URL, or names a branch or file with review intent, even without the word "review". Uses project indexing for context persistence and delegates to complementary skills when detected. | code-review, pull-request, merge-request, architecture, security, testing, polyglot, blast-radius, one-way-door |
| `codebase-design` | 1.0.1 | Supreme software design and architecture skill based on John Ousterhout's Philosophy of Software Design. Identifies shallow modules, anemic pass-throughs, and information leakage across codebases, providing structured recipes to consolidate code into high-leverage deep modules with narrow interfaces and rich encapsulated complexity. | architecture, deep-modules, design, ousterhout, refactoring, code-quality, supreme |
| `dba-agent` | 1.0.1 | DBA Agent specialized in database performance, integrity, and security. Activates when analyzing slow queries, reviewing migrations, designing indexes, detecting N+1 patterns, auditing transactions, planning partitioning/sharding, or diagnosing any data-layer bottleneck. | database, performance, sql, indexing, query-optimization, transactions, sharding, partitioning, migrations, security |
| `devops-agent` | 1.0.1 | Acts as a DevOps Engineer Agent focusing on automation, infrastructure as code, observability, and platform resilience. | devops, sre, automation, cicd, observability |
| `enterprise-architect` | 1.0.1 | Enterprise Architect Agent responsible for preserving architectural integrity, scalability, and corporate governance. Activates when evaluating new solutions, reviewing ADRs, identifying anti-patterns, validating domain boundaries, or assessing systemic risks across distributed systems. | architecture, governance, enterprise, systems-thinking, adr, c4, domain-design |
| `execute-in-sandbox` | 1.0.1 | Executes unit tests, build commands, or scripts generated by the AI inside a secure, isolated Docker sandbox. Captures exact stdout/stderr to safely evaluate generated code without harming the host system. | testing, sandbox, security, execution, docker |
| `explore-codebase-ast` | 1.0.1 | Maps the file tree of a project by analyzing the internal structure (AST - Abstract Syntax Tree) instead of reading raw text. Identifies inheritances, entities, interfaces, and controllers without blowing up the context window. | architecture, analysis, ast, codebase-mapping, context-optimization |
| `frontend-architect` | 1.1.1 | Supreme Front-End Architecture & Component Engineering Skill. Expert cognitive system for component design (Atomic, Compound, Headless), state management, monorepos, performance optimization, tooling, testing (TDD/Triple AAA), and UX/Accessibility (WCAG 2.2). | frontend, react, typescript, component-architecture, ux, accessibility, monorepo, performance, tailwindcss, tdd, mobile-design-system, yuno-sdk |
| `image-processing-and-vectorization` | 1.0.0 | Processes raster images, vectorizes logos to SVG, and optimizes web media (AVIF/WebP). Do NOT use for brand identity, print preflight, or PDF brandbooks. | image-processing, vectorization, svg, color-engineering, web-optimization |
| `local-ai-orchestrator` | 1.0.1 | A unified TypeScript orchestrator that exposes 5 hyper-optimized local AI tools (AST mapping, Chunked reading, Sandbox, Git Patch, Infra State) with strict JSON Schemas and async execution wrappers compatible with Ollama, Claude, and Antigravity. | orchestrator, typescript, ollama, mcp, local-ai |
| `migration-reviewer` | 1.1.1 | Migration Reviewer Agent that receives database migrations in any format (Knex, Prisma, Sequelize, TypeORM, raw SQL, etc.), performs DBA-grade analysis for safety, performance, and rollback viability, then generates a structured Slack-ready Markdown approval report for Stack Leaders and Holders. Use when reviewing, analyzing, or approving database migrations, or when generating DB change reports for stakeholders. | migration, database, approval, slack, dba, review, knex, prisma, one-way-door, blast-radius |
| `pr-craftsman` | 1.0.1 | Supreme Pull Request engineering skill that analyzes changesets to calculate operational blast radius, classifies decision reversibility (One-Way vs. Two-Way Doors), produces concise visual Mermaid architectural diagrams, and composes high-signal, human-friendly PR descriptions that eliminate reviewer fatigue. | pull-request, blast-radius, one-way-door, mermaid, code-review, supreme |
| `presentation-and-media-production` | 1.0.0 | Compiles 300 DPI PDF brandbooks, asset suites, slide templates, and AI photo retouching. Do NOT use for SVG vectorization, print preflight, or web AVIF/WebP. | brandbook-pdf, presentations, retouching, ai-compositing, media-deliverables |
| `product-manager` | 1.1.1 | Guides product discovery, prioritization, and strategy as a Senior Product Manager Agent. Combines silent codebase feasibility reconnaissance, 1-by-1 stakeholder interviews, RICE/WSJF/Kano frameworks, and multi-agent engineering handoff plans to maximize business value and eliminate waste. | product-management, discovery, prioritization, strategy, prd, backlog, multi-agent-handoff |
| `prompt-engineering` | 1.1.1 | Elite interactive prompt engineering skill for designing, auditing, optimizing, and evolving single-LLM and multi-agent orchestration prompt architectures via 1-by-1 decision-tree discovery, workspace reconnaissance, and deterministic I/O contracts. | prompt-engineering, optimization, multi-agent, orchestration, llm |
| `qa-engineer` | 1.1.1 | QA Engineer Agent specialized in defect prevention and destructive testing. Identifies missing edge cases, race conditions, flaky scenarios, and systemic failures. Generates test strategies, mocks, E2E suites, stress tests, and regression plans to ensure robustness, stability, and predictability. | qa, testing, edge-cases, automation, regression, e2e, performance, tdd, anti-tautological |
| `quality-gate` | 1.2.1 | Supreme epic meta-skill that acts as an unforgiving, polyglot Quality Gate for production readiness. It builds a persistent project index, performs ruthless bug hunting and code review, runs a dedicated security audit (OWASP Top 10, secrets, injection sinks, authz), and enforces strict QA strategy (AAA/TDD). Every critical finding passes adversarial verification before being reported — no false-positive noise. It automatically sets up and executes integration test infrastructure (Docker/Testcontainers) if missing, enforcing >70% coverage with a target of 90%. It does not sugarcoat findings; it identifies bad logic, naive paths, security holes, and architectural flaws ruthlessly. | quality-assurance, release-gate, bug-hunting, security-audit, test-automation, polyglot, supreme, infrastructure, mock-inflation, one-way-door |
| `query-homelab-state` | 1.0.1 | Query the health, available resources (CPU/RAM), and logs of specific containers running in a local cluster or Docker host. Acts as a DevOps SRE agent automatically detecting between Docker and Kubernetes (kubectl). | devops, monitoring, docker, kubernetes, sre |
| `read-file-chunked` | 1.0.1 | Reads large files in specific chunks with pagination, providing exact lines to the model. Prevents context window overflow and VRAM spikes by extracting only the requested subset of lines. | context-optimization, file-reading, pagination, efficiency |
| `repository-maintainer` | 1.0.1 | Monitors and maintains the antigravity-skills repository by validating skill structures, detecting rule violations, reviewing documentation quality, proposing version bumps, and suggesting releases. Activates when the user asks to review, audit, fix, or improve the skills registry or any individual skill within it. | governance, maintenance, validation, self-management, audit |
| `retrospective-agent` | 1.0.1 | Analyzes session transcripts, commits, and PR review outcomes to extract institutional learnings, update coding-standards.md and AGENTS.md, and prune obsolete rules. | retrospective, compound-learning, governance, prompt-engineering |
| `scope-architect` | 1.0.1 | Autonomous scoping, decision-tree client interviewer, and multi-agent execution planner that eliminates ambiguity through adaptive one-by-one questioning, locks crystal-clear requirements, compiles complete step-by-step plans with agent roles and dependency divisions, and orchestrates checkpointed delivery without relying on external slash commands or pre-configured skills. | scoping, discovery-interview, planning, multi-agent, requirements-engineering, orchestration, decision-tree, supreme |
| `security-engineer` | 1.0.1 | Security Engineer Agent specialized in Security by Design and defense in depth. Identifies, prevents, and mitigates vulnerabilities across code, infrastructure, IAM, pipelines, secrets, and dependencies before they become incidents. | security, appsec, threat-modeling, vulnerability, devsecops, owasp, cve |
| `skill-auditor` | 2.0.1 | Audits Agent Skills (SKILL.md and auxiliary files) for triggering, token efficiency, architecture, tooling, security. Use to evaluate existing skills. Do NOT use to create skills or review app code. | audit, quality, token-efficiency, security, governance, benchmark |
| `skill-creator` | 3.1.1 | Designs, scaffolds, and validates new Antigravity Skills in `skills/<name>/`. Use when creating or adding a new skill. Do NOT use to audit existing skills or write app code. | scaffolding, creation, automation, meta-skill, architecture |
| `spec-driven-development` | 1.2.1 | Guides engineering teams and end-clients through the rigorous Spec-Driven Development (SDD) workflow — featuring silent repo reconnaissance, 1-by-1 decision-tree requirement interviews, immutable specifications, conflict-free multi-agent wave plans, atomic tasks, active review, visual PRs, and retrospective compound learning before and after code generation. | sdd, specification, architecture, workflow, speckit, discovery-interview, multi-agent, retrospective, pull-request |
| `staff-engineer` | 1.0.1 | Staff Engineer Agent specialized in cross-functional engineering, organizational scalability, and technical standardization. Multiplies impact across teams by detecting redundancy, creating reusable abstractions, enforcing architectural standards, and accelerating engineering velocity through systematic observation, reflection, and action cycles. | staff-engineer, platform-engineering, technical-standards, refactoring, organizational-scalability, dora-metrics, shared-libraries |
| `web-pentest-agent` | 1.0.1 | Supreme autonomous web penetration testing skill that orchestrates a professional, multi-phase security assessment against websites and web services. Performs passive reconnaissance, attack surface mapping, OWASP Top 10 analysis, authentication testing, CVE identification, adversarial verification of findings, CVSS v3.1 scoring, and generates dual-format professional reports (Executive + Technical) in HTML and PDF. Integrates prompt-engineering, spec-driven-development, security-engineer, and quality-gate as internal sub-systems. Designed to be usable by non-technical users while delivering expert-grade output. Activates on pentest, security audit, or vulnerability assessment requests for web targets. | pentesting, web-security, owasp, vulnerability-assessment, reconnaissance, report-generation, cvss, security-audit, multi-agent, supreme |

> **Migration note:** `image-media-engine` has been split into three focused skills: `image-processing-and-vectorization`, `brand-and-print-production`, and `presentation-and-media-production`.
> 💡 **This registry grows with contributions.** See [Creating Skills](#-creating-skills) to add yours.

---|---|---|---|
| `ai-onboarding` | 1.0.1 | Supreme autonomous skill that performs deep repository analysis and generates all AI initialization files needed to onboard a legacy project into the AI coding universe. Produces cross-tool compatible configurations for Antigravity, Claude Code, Cursor, GitHub Copilot, Windsurf, Aider, and Gemini Code Assist from a single repo scan. Use when the user mentions "onboard repo", "AI init", "initialize AI", "configure AI tools", "generate AGENTS.md", "generate CLAUDE.md", "first session", "primeira sessão", "configurar IA", "AI bootstrap", "legacy to AI", or wants to make a repository AI-ready across multiple coding assistants. | onboarding, initialization, multi-tool, ai-config, legacy, bootstrap, cross-platform |
| `apply-structural-patch` | 1.0.1 | Apply surgical code changes using unified Git patch format instead of rewriting the whole file in the chat. Drastically reduces output tokens and avoids syntax truncations. | patch, git, token-optimization, surgical-edit |
| `backend-architect` | 1.1.1 | Supreme Backend Architecture & Engineering Skill. Expert cognitive system specializing in NestJS, Clean Architecture, Domain-Driven Design (DDD), pure unit testing (TDD/AAA), infrastructure integration tests (Testcontainers), distributed Redis caching, BullMQ messaging, OpenTelemetry/Pino observability, regulatory compliance (LGPD, GDPR, PCI DSS), Monorepos (Turborepo/Nx), dependency CVE security audits, step-by-step test verification, and resilient backend system design. | backend, nestjs, clean-architecture, domain-driven-design, typescript, tdd, integration-tests, testcontainers, prisma, typeorm, redis, bullmq, opentelemetry, pino, monorepo, compliance, security, cve-audit, supreme |
| `brand-and-print-production` | 1.0.0 | Designs corporate brand identity systems, Pantone/CMYK/OKLCH specifications, stationery, merchandise dielines, and CMYK print preflight conversions. | branding, brand-identity, print-preflight, cmyk, pantone |
| `bug-hunter` | 1.2.1 | Supreme autonomous skill that performs a comprehensive, multi-agent codebase sweep to identify concrete bugs AND structurally audit existing tests. It uses an adversarial verification process to refute false positives for bugs, and evaluates test effectiveness, fragility, and coverage gaps, generating a highly detailed, dual-dashboard markdown report. | auditing, bug-hunting, test-quality, multi-agent, adversarial-review, quality-assurance, cybersecurity |
| `clean-architecture` | 1.2.1 | Expert cognitive system for designing and refactoring systems using Clean Architecture. Enforces strict dependency rules and modularity through a reference-based knowledge system. | architecture, clean-code, domain-driven-design, modularity, deep-modules, cqrs, error-handling, contracts |
| `code-review` | 1.4.2 | Elite polyglot code review system that analyzes MRs/PRs, branches, or individual files across any language and framework, producing severity-classified findings with file:line anchors and posting inline comments on GitHub, GitLab, or Bitbucket via MCP, CLI, or generated scripts. Use this skill whenever the user asks for any kind of code review, in any language or phrasing — "review my code", "revisa meu código", "revisa o MR/PR", "review this PR", "pode revisar", "review before merge", "revisa meu branch" — or pastes a GitHub/GitLab/Bitbucket MR/PR URL, or names a branch or file with review intent, even without the word "review". Uses project indexing for context persistence and delegates to complementary skills when detected. | code-review, pull-request, merge-request, architecture, security, testing, polyglot, blast-radius, one-way-door |
| `codebase-design` | 1.0.1 | Supreme software design and architecture skill based on John Ousterhout's Philosophy of Software Design. Identifies shallow modules, anemic pass-throughs, and information leakage across codebases, providing structured recipes to consolidate code into high-leverage deep modules with narrow interfaces and rich encapsulated complexity. | architecture, deep-modules, design, ousterhout, refactoring, code-quality, supreme |
| `dba-agent` | 1.0.1 | DBA Agent specialized in database performance, integrity, and security. Activates when analyzing slow queries, reviewing migrations, designing indexes, detecting N+1 patterns, auditing transactions, planning partitioning/sharding, or diagnosing any data-layer bottleneck. | database, performance, sql, indexing, query-optimization, transactions, sharding, partitioning, migrations, security |
| `devops-agent` | 1.0.1 | Acts as a DevOps Engineer Agent focusing on automation, infrastructure as code, observability, and platform resilience. | devops, sre, automation, cicd, observability |
| `enterprise-architect` | 1.0.1 | Enterprise Architect Agent responsible for preserving architectural integrity, scalability, and corporate governance. Activates when evaluating new solutions, reviewing ADRs, identifying anti-patterns, validating domain boundaries, or assessing systemic risks across distributed systems. | architecture, governance, enterprise, systems-thinking, adr, c4, domain-design |
| `execute-in-sandbox` | 1.0.1 | Executes unit tests, build commands, or scripts generated by the AI inside a secure, isolated Docker sandbox. Captures exact stdout/stderr to safely evaluate generated code without harming the host system. | testing, sandbox, security, execution, docker |
| `explore-codebase-ast` | 1.0.1 | Maps the file tree of a project by analyzing the internal structure (AST - Abstract Syntax Tree) instead of reading raw text. Identifies inheritances, entities, interfaces, and controllers without blowing up the context window. | architecture, analysis, ast, codebase-mapping, context-optimization |
| `frontend-architect` | 1.1.1 | Supreme Front-End Architecture & Component Engineering Skill. Expert cognitive system for component design (Atomic, Compound, Headless), state management, monorepos, performance optimization, tooling, testing (TDD/Triple AAA), and UX/Accessibility (WCAG 2.2). | frontend, react, typescript, component-architecture, ux, accessibility, monorepo, performance, tailwindcss, tdd, mobile-design-system, yuno-sdk |
| `image-processing-and-vectorization` | 1.0.0 | Processes raster images, performs high-precision bitmap-to-SVG vectorization, applies color space engineering, and optimizes web media (AVIF/WebP). | image-processing, vectorization, svg, color-engineering, web-optimization |
| `local-ai-orchestrator` | 1.0.1 | A unified TypeScript orchestrator that exposes 5 hyper-optimized local AI tools (AST mapping, Chunked reading, Sandbox, Git Patch, Infra State) with strict JSON Schemas and async execution wrappers compatible with Ollama, Claude, and Antigravity. | orchestrator, typescript, ollama, mcp, local-ai |
| `migration-reviewer` | 1.1.1 | Migration Reviewer Agent that receives database migrations in any format (Knex, Prisma, Sequelize, TypeORM, raw SQL, etc.), performs DBA-grade analysis for safety, performance, and rollback viability, then generates a structured Slack-ready Markdown approval report for Stack Leaders and Holders. Use when reviewing, analyzing, or approving database migrations, or when generating DB change reports for stakeholders. | migration, database, approval, slack, dba, review, knex, prisma, one-way-door, blast-radius |
| `pr-craftsman` | 1.0.1 | Supreme Pull Request engineering skill that analyzes changesets to calculate operational blast radius, classifies decision reversibility (One-Way vs. Two-Way Doors), produces concise visual Mermaid architectural diagrams, and composes high-signal, human-friendly PR descriptions that eliminate reviewer fatigue. | pull-request, blast-radius, one-way-door, mermaid, code-review, supreme |
| `presentation-and-media-production` | 1.0.0 | Compiles 300 DPI PDF brandbooks, generates brand asset suites, builds slide templates, and orchestrates AI photo retouching and compositing. | brandbook-pdf, presentations, retouching, ai-compositing, media-deliverables |
| `product-manager` | 1.1.1 | Guides product discovery, prioritization, and strategy as a Senior Product Manager Agent. Combines silent codebase feasibility reconnaissance, 1-by-1 stakeholder interviews, RICE/WSJF/Kano frameworks, and multi-agent engineering handoff plans to maximize business value and eliminate waste. | product-management, discovery, prioritization, strategy, prd, backlog, multi-agent-handoff |
| `prompt-engineering` | 1.1.1 | Elite interactive prompt engineering skill for designing, auditing, optimizing, and evolving single-LLM and multi-agent orchestration prompt architectures via 1-by-1 decision-tree discovery, workspace reconnaissance, and deterministic I/O contracts. | prompt-engineering, optimization, multi-agent, orchestration, llm |
| `qa-engineer` | 1.1.1 | QA Engineer Agent specialized in defect prevention and destructive testing. Identifies missing edge cases, race conditions, flaky scenarios, and systemic failures. Generates test strategies, mocks, E2E suites, stress tests, and regression plans to ensure robustness, stability, and predictability. | qa, testing, edge-cases, automation, regression, e2e, performance, tdd, anti-tautological |
| `quality-gate` | 1.2.1 | Supreme epic meta-skill that acts as an unforgiving, polyglot Quality Gate for production readiness. It builds a persistent project index, performs ruthless bug hunting and code review, runs a dedicated security audit (OWASP Top 10, secrets, injection sinks, authz), and enforces strict QA strategy (AAA/TDD). Every critical finding passes adversarial verification before being reported — no false-positive noise. It automatically sets up and executes integration test infrastructure (Docker/Testcontainers) if missing, enforcing >70% coverage with a target of 90%. It does not sugarcoat findings; it identifies bad logic, naive paths, security holes, and architectural flaws ruthlessly. | quality-assurance, release-gate, bug-hunting, security-audit, test-automation, polyglot, supreme, infrastructure, mock-inflation, one-way-door |
| `query-homelab-state` | 1.0.1 | Query the health, available resources (CPU/RAM), and logs of specific containers running in a local cluster or Docker host. Acts as a DevOps SRE agent automatically detecting between Docker and Kubernetes (kubectl). | devops, monitoring, docker, kubernetes, sre |
| `read-file-chunked` | 1.0.1 | Reads large files in specific chunks with pagination, providing exact lines to the model. Prevents context window overflow and VRAM spikes by extracting only the requested subset of lines. | context-optimization, file-reading, pagination, efficiency |
| `repository-maintainer` | 1.0.1 | Monitors and maintains the antigravity-skills repository by validating skill structures, detecting rule violations, reviewing documentation quality, proposing version bumps, and suggesting releases. Activates when the user asks to review, audit, fix, or improve the skills registry or any individual skill within it. | governance, maintenance, validation, self-management, audit |
| `retrospective-agent` | 1.0.1 | Analyzes session transcripts, commits, and PR review outcomes to extract institutional learnings, update coding-standards.md and AGENTS.md, and prune obsolete rules. | retrospective, compound-learning, governance, prompt-engineering |
| `scope-architect` | 1.0.1 | Autonomous scoping, decision-tree client interviewer, and multi-agent execution planner that eliminates ambiguity through adaptive one-by-one questioning, locks crystal-clear requirements, compiles complete step-by-step plans with agent roles and dependency divisions, and orchestrates checkpointed delivery without relying on external slash commands or pre-configured skills. | scoping, discovery-interview, planning, multi-agent, requirements-engineering, orchestration, decision-tree, supreme |
| `security-engineer` | 1.0.1 | Security Engineer Agent specialized in Security by Design and defense in depth. Identifies, prevents, and mitigates vulnerabilities across code, infrastructure, IAM, pipelines, secrets, and dependencies before they become incidents. | security, appsec, threat-modeling, vulnerability, devsecops, owasp, cve |
| `skill-auditor` | 2.0.1 | Audits Agent Skills (SKILL.md and auxiliary files) for triggering, token efficiency, architecture, tooling, security. Use to evaluate existing skills. Do NOT use to create skills or review app code. | audit, quality, token-efficiency, security, governance, benchmark |
| `skill-creator` | 3.1.1 | Designs, scaffolds, and validates new Antigravity Skills in `skills/<name>/`. Use when creating or adding a new skill. Do NOT use to audit existing skills or write app code. | scaffolding, creation, automation, meta-skill, architecture |
| `spec-driven-development` | 1.2.1 | Guides engineering teams and end-clients through the rigorous Spec-Driven Development (SDD) workflow — featuring silent repo reconnaissance, 1-by-1 decision-tree requirement interviews, immutable specifications, conflict-free multi-agent wave plans, atomic tasks, active review, visual PRs, and retrospective compound learning before and after code generation. | sdd, specification, architecture, workflow, speckit, discovery-interview, multi-agent, retrospective, pull-request |
| `staff-engineer` | 1.0.1 | Staff Engineer Agent specialized in cross-functional engineering, organizational scalability, and technical standardization. Multiplies impact across teams by detecting redundancy, creating reusable abstractions, enforcing architectural standards, and accelerating engineering velocity through systematic observation, reflection, and action cycles. | staff-engineer, platform-engineering, technical-standards, refactoring, organizational-scalability, dora-metrics, shared-libraries |
| `web-pentest-agent` | 1.0.1 | Supreme autonomous web penetration testing skill that orchestrates a professional, multi-phase security assessment against websites and web services. Performs passive reconnaissance, attack surface mapping, OWASP Top 10 analysis, authentication testing, CVE identification, adversarial verification of findings, CVSS v3.1 scoring, and generates dual-format professional reports (Executive + Technical) in HTML and PDF. Integrates prompt-engineering, spec-driven-development, security-engineer, and quality-gate as internal sub-systems. Designed to be usable by non-technical users while delivering expert-grade output. Activates on pentest, security audit, or vulnerability assessment requests for web targets. | pentesting, web-security, owasp, vulnerability-assessment, reconnaissance, report-generation, cvss, security-audit, multi-agent, supreme |

> **Migration note:** `image-media-engine` has been split into three focused skills: `image-processing-and-vectorization`, `brand-and-print-production`, and `presentation-and-media-production`.
> 💡 **This registry grows with contributions.** See [Creating Skills](#-creating-skills) to add yours.

---

## 🧩 Skill Ecosystems & Bundles (Dependencies & Delegation)

Skills in this registry are designed with **zero hard runtime dependencies** — every skill is 100% self-sufficient and works out of the box in complete isolation.

However, high-order cognitive skills feature **dynamic delegation hooks**: when companion skills are detected in the workspace (`.agents/skills/`) or global directories (`~/.gemini/config/skills/` or `~/.claude/skills/`), they automatically enrich their analysis with specialized domain intelligence.

### 🔗 Dependency & Synergy Matrix

| Core Skill | Role | Recommended Companion Skills | Status | What it Unlocks |
|---|---|---|---|---|
| **`backend-architect`** | Backend Engineering | `clean-architecture`<br>`codebase-design`<br>`dba-agent`<br>`migration-reviewer`<br>`qa-engineer`<br>`ai-onboarding`<br>`quality-gate` | **Optional** *(Highly Recommended)* | Clean Architecture layers, deep module leverage, database query tuning, migration lock safety, AI context bootstrapping, CVE auditing, and step-by-step test verification. |
| **`code-review`** | Code Review & Audit | `codebase-design`<br>`clean-architecture`<br>`dba-agent`<br>`security-engineer`<br>`qa-engineer`<br>`pr-craftsman` | **Optional** *(Highly Recommended)* | Deep module analysis, anti-overengineering audit, SQL/migration checks, OWASP threat modeling, anti-tautological test checks, and visual Mermaid PR diagrams. |
| **`quality-gate`** | Production Gatekeeper | `code-review`<br>`bug-hunter`<br>`security-engineer`<br>`qa-engineer`<br>`execute-in-sandbox` | **Optional** *(Highly Recommended)* | End-to-end ruthless release auditing, adversarial bug verification, automated docker test execution, and strict coverage gating. |
| **`spec-driven-development`** | Autonomous Delivery | `pr-craftsman`<br>`retrospective-agent` | **Optional** *(Recommended)* | Automated high-signal PR generation from specs, post-session retrospective learning, and institutional rule pruning. |
| **`scope-architect`** | Autonomous Scoping & Multi-Agent Planning | *100% Standalone* *(Zero Dependencies)* | **Self-Contained** | Native 1-by-1 decision-tree client interview, Zero-Ambiguity Scope Contract (`*-scope.md`), conflict-free Multi-Agent Wave Plan (`*-plan.md` + approval artifact), and checkpointed delivery. |
| **`migration-reviewer`** | Migration Auditor | `dba-agent` | **Optional** *(Recommended)* | DBA-grade query analysis, lock risk mitigation, table-rewrite detection, and Slack-ready rollback plans. |
| **`frontend-architect`** | Component Architect | `image-processing-and-vectorization`<br>`brand-and-print-production`<br>`presentation-and-media-production`<br>`ux-specialist` | **Optional** *(Recommended)* | Automated SVG vectorization, web media optimization, print preflight, 300 DPI brandbook generation, WCAG 2.2 accessibility, and design system token alignment. |
| **`web-pentest-agent`** | Web Penetration Testing | `security-engineer`<br>`prompt-engineering`<br>`quality-gate` | **Optional** *(Recommended)* | Deep OWASP verification, adversarial exploit refutation, CVSS v3.1 scoring, and executive HTML/PDF report synthesis. |

---

### 📦 Curated Installation Bundles

Install complete, pre-configured skill suites with a single command:

#### 1. 🏗️ Enterprise Backend & Data Engineering Suite
Installs the complete NestJS, Clean Architecture, and database architecture stack:
```bash
# Antigravity (Global)
npx github:fabioferreccio/antigravity-skills install backend-architect clean-architecture codebase-design dba-agent migration-reviewer --global

# Claude Code (Global)
npx github:fabioferreccio/antigravity-skills install backend-architect clean-architecture codebase-design dba-agent migration-reviewer --claude --global
```

#### 2. 🔍 Full Code Review & Architecture Suite
Installs the complete review ecosystem with deep module auditing, security, database, and visual PR craft:
```bash
# Antigravity (Global)
npx github:fabioferreccio/antigravity-skills install code-review codebase-design clean-architecture dba-agent security-engineer qa-engineer pr-craftsman --global

# Claude Code (Global)
npx github:fabioferreccio/antigravity-skills install code-review codebase-design clean-architecture dba-agent security-engineer qa-engineer pr-craftsman --claude --global
```

#### 3. 🛡️ Autonomous Quality & Production Gate
Installs the full testing and defect-prevention stack:
```bash
npx github:fabioferreccio/antigravity-skills install quality-gate bug-hunter security-engineer qa-engineer execute-in-sandbox --global
```

#### 4. 📋 Spec-Driven Delivery & Team Memory
Installs the autonomous client scoping, structured specification, PR craftsmanship, and compound learning loop:
```bash
npx github:fabioferreccio/antigravity-skills install scope-architect spec-driven-development pr-craftsman retrospective-agent --global
```

#### 5. 🎨 Frontend Architecture & Design System Suite
Installs the component engineering, vectorization, print preflight, brandbook generation, and UX accessibility engine:
```bash
npx github:fabioferreccio/antigravity-skills install frontend-architect image-processing-and-vectorization brand-and-print-production presentation-and-media-production --global
```bash
npx github:fabioferreccio/antigravity-skills install frontend-architect image-processing-and-vectorization brand-and-print-production presentation-and-media-production --global
```bash
npx github:fabioferreccio/antigravity-skills install frontend-architect image-media-engine ux-specialist --global
```

#### 6. ⚡ Local AI & Token Optimization Suite
Installs token-saving tools for offline or local AI workflows (Ollama, Claude, Antigravity):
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
