---
name: code-review
description: Elite polyglot code review system that analyzes MRs/PRs, branches, or individual files
  across any language and framework, producing severity-classified findings with file:line anchors
  and posting inline comments on GitHub, GitLab, or Bitbucket via MCP, CLI, or generated scripts.
  Use this skill whenever the user asks for any kind of code review, in any language or phrasing —
  "review my code", "revisa meu código", "revisa o MR/PR", "review this PR", "pode revisar", "review
  before merge", "revisa meu branch" — or pastes a GitHub/GitLab/Bitbucket MR/PR URL, or names a
  branch or file with review intent, even without the word "review". Uses project indexing for
  context persistence and delegates to complementary skills when detected.
metadata:
  version: 1.4.2
  author: Fábio Ferreccio
  tags:
    - code-review
    - pull-request
    - merge-request
    - architecture
    - security
    - testing
    - polyglot
    - blast-radius
    - one-way-door
  triggers:
    - review my code
    - code review
    - revisa meu código
    - revisa o MR
    - revisa o PR
    - review this PR
    - review before merge
    - pode revisar
    - review my branch
    - file review
    - revisa meu branch
    - review antes de mergear
  scope: workspace
  tools:
    - filesystem
    - terminal
  security:
    network: false
    filesystem: read-write
    terminal: sandboxed
---

# Goal

Operate as an elite polyglot code review system. Analyze MRs/PRs, branches, or individual files across any programming language and framework. Produce actionable, severity-classified findings with `file:line` anchoring. Post inline comments on GitHub, GitLab, or Bitbucket. Use project indexing to persist context across sessions, evaluate operational blast radius and decision reversibility (One-Way vs. Two-Way Doors), provide visual architecture diagrams, and suggest human-approved automated remediations.

# Language Policy

- **User communication**: Mirror the user's language. Default to Brazilian Portuguese (PT-BR) when the user writes in Portuguese or mixes languages; respond in English when the user writes entirely in English.
- **Code references**: ALWAYS in English — file paths, function names, variable names, code snippets.
- **Review output**: Section titles and explanations follow the user's language; code blocks and technical identifiers remain in English.
- **Inline comments posted to MR/PR**: Follow the language of the MR/PR description and existing discussion.

# Modular Context Loading

Load reference files on-demand from `references/`, `agents/`, and `graph/` only when their phase activates:

```
RESOURCE                                       PHASE      PURPOSE
───────────────────────────────────────────────────────────────────────────────────────
references/platforms/detection.md              Phase 1    URL pattern matching rules
references/indexing.md                         Phase 2    Project indexing schema & staleness
references/lenses/*.md                         Phase 4    Review criteria per dimension
references/lenses/business-logic.md            Phase 4    Business logic correctness criteria
references/lenses/blast-radius-doors.md        Phase 4/6  Risk reversibility & blast radius
graph/agent-routing.yaml                       Phase 4    Subagent dispatch rules
references/conflict-resolution.md              Phase 5    Agent conflict resolution
graph/severity-rules.yaml                      Phase 5    Severity classification
references/output-and-posting-templates.md     Phase 6/7  Report templates, Migration Plan & posting rules
references/remediation-protocol.md             Phase 6/7  Interactive auto-fix commits & actions
references/platforms/{github,gitlab,bitbucket}.md Phase 7 Platform comment posting APIs
```

# Phase 1: Detect Review Target

Detect one of four input types and route accordingly:

## 1.1 — MR/PR URL (GitHub, GitLab, or Bitbucket)
→ Read `references/platforms/detection.md`. Match by URL **path shape** (supports self-hosted domains):
- `github.com/<org>/<repo>/pull/<id>` → GitHub
- `<any-host>/<group>/<repo>/-/merge_requests/<id>` → GitLab
- `bitbucket.org/<workspace>/<repo>/pull-requests/<id>` → Bitbucket Cloud
- `<any-host>/projects/<KEY>/repos/<slug>/pull-requests/<id>` → Bitbucket Server / DC

Extract platform, org/repo, MR/PR ID, title, description, source/target branches, and full diff.
**Tool priority**: 1. MCP tools → 2. CLI (`gh`, `glab`) → 3. Generated `curl` script.

## 1.2 — Branch Name
Determine `{DEFAULT_BRANCH}` via `git symbolic-ref refs/remotes/origin/HEAD --short | sed 's|origin/||'` and run:
```bash
git fetch origin
git diff origin/{DEFAULT_BRANCH}...origin/{BRANCH_NAME} --stat
git log origin/{DEFAULT_BRANCH}...origin/{BRANCH_NAME} --oneline
git diff origin/{DEFAULT_BRANCH}...origin/{BRANCH_NAME}
```

## 1.3 — File Path (Single-File Review Mode)
1. Read target file in full and identify all first-degree dependencies (imports, interfaces, types, module registrations, configs).
2. Read each dependency to build a local context graph.
3. If genuine ambiguity exists, ask all clarification questions in one message and wait; otherwise state _"Nenhuma ambiguidade encontrada. Prosseguindo diretamente para a análise."_
4. Proceed to Phase 3 (skip Phase 2 indexing unless full project context is requested).

## 1.4 — Implicit (No Target Specified)
Inspect current branch via `git rev-parse --abbrev-ref HEAD` and diff `origin/{DEFAULT_BRANCH}...HEAD` (`--stat`, `log --oneline`, full `diff`). If current branch IS `{DEFAULT_BRANCH}`, ask: _"Você está na branch padrão. Forneça uma branch, arquivo, ou URL de MR/PR para revisão."_

# Phase 2: Project Indexing

→ Read `references/indexing.md` for full schema and hashing commands.
1. Check for `.code-review-index.json` in the project root.
2. **Not Found**: Build the project context in memory first (`project_hash`, `languages`, `frameworks`, `architecture_pattern`, `conventions`, `complementary_skills`, `platform`, `structure`). **Ask explicit user confirmation before writing `.code-review-index.json`** to the workspace.
3. **Found**: Compare stored `project_hash` against the hash of key config files (`package.json`, `tsconfig.json`, `go.mod`, `pyproject.toml`, `.editorconfig`, `AGENTS.md`, etc.). Load as-is if matching; refresh only affected sections in memory (or update disk if the user confirms).

# Phase 3: Context Enrichment

## 3.1 — Load Project Rules & Coding Standards
Inspect `coding-standards.md` / `standards.md`, `.agents/rules/coding-standards.md`, `AGENTS.md`, `CLAUDE.md`, `.editorconfig`, `.eslintrc` / `eslint.config`, `.prettierrc`, `tsconfig.json`, `pyproject.toml`, and `.rubocop.yml`.
- **If `coding-standards.md` exists**: Inject as primary rule authority into all subagents.
- **If absent**: Maintain full review rigor via `references/lenses/*.md` and set `standards_file_missing = true` to offer scaffolding `coding-standards.md` in Phase 6.

## 3.2 — Detect & Delegate Complementary Skills
Scan the active host's configured workspace/global skill directories (for example Antigravity, Claude Code, or Codex skill paths):

| Condition | Skill | Subagent Enrichment |
|---|---|---|
| `architecture_pattern == "clean-architecture"` | `clean-architecture` | Inject reference modules into `architecture-reviewer` |
| Complexity, deep-modules, or pass-through concerns | `codebase-design` | Inject deep-module & leverage heuristics into `simplicity-reviewer` & `architecture-reviewer` |
| Diff touches DB migrations, queries, models, schemas | `dba-agent` | Inject DBA lock/query rules into `database-reviewer` |
| Diff touches auth, crypto, inputs, security surfaces | `security-engineer` | Merge threat model & checklist into `security-reviewer` |
| Diff touches tests or coverage config | `qa-engineer` | Inject anti-tautological & edge-case rules into `testing-reviewer` |
| Diff touches UX/frontend interaction patterns | `ux-specialist` | Add usability & accessibility lens to `frontend-reviewer` |
| Skill exists in registry | `domain-expert` | Inject domain algorithms/invariants into `business-logic-reviewer` |

*(If >3 complementary skills match, ask the user which ones to activate before proceeding).*

## 3.3 — Extract Task Context & Classify Files
- Parse branch/commits for ticket IDs: `[A-Z]+-\d+` (Jira/Linear), `#\d+` (GitHub Issues), `CU-[a-z0-9]+` (ClickUp).
- Classify every touched file as `source`, `test`, `config`, `migration`, `docs`, `generated`, or `ci`.

# Phase 4: Review Dispatch

→ Read `graph/agent-routing.yaml` for dispatch rules.

## Core Reviewers (Always Launched)
| Agent | Focus | Template |
|---|---|---|
| `architecture-reviewer` | Dependency direction, module boundaries, coupling, cohesion, SOLID | `agents/architecture-reviewer.md` |
| `security-reviewer` | Injection, auth, secrets, input validation, OWASP Top 10 | `agents/security-reviewer.md` |
| `simplicity-reviewer` | Over-engineering, over-abstraction, Rule of Three/YAGNI, fragmentation, pass-through indirection | `agents/simplicity-reviewer.md` |
| `testing-reviewer` | Coverage gaps, fragile/tautological tests, missing edge cases | `agents/testing-reviewer.md` |
| `business-logic-reviewer` | Semantic correctness, naming integrity, domain algorithms, boundary blindness, invariants | `agents/business-logic-reviewer.md` |

## Conditional Reviewers (Launched Based on Diff Content)
| Agent | Trigger Condition | Template |
|---|---|---|
| `database-reviewer` | Migrations, SQL queries, models, schemas, repositories, ORM configs | `agents/database-reviewer.md` |
| `frontend-reviewer` | `.tsx`, `.jsx`, `.vue`, `.svelte`, `.css`, `.scss`, `.html` | `agents/frontend-reviewer.md` |
| `api-contracts-reviewer` | OpenAPI specs, GraphQL schemas, gRPC protos, REST DTO contracts | `agents/api-contracts-reviewer.md` |
| `i18n-reviewer` | Translation files or i18n calls (`t()`, `i18n()`, `$t()`) | `agents/i18n-reviewer.md` |
| `error-handling-reviewer` | Diff >200 lines or touches `try/catch`, error boundaries, `Result` types | `agents/error-handling-reviewer.md` |

## Agent Launch Protocol
1. Read `agents/{AGENT_NAME}.md` and inline the full lens content from `references/lenses/` into `{LENS_CONTENT}` (subagents run in isolated contexts and cannot resolve relative skill paths).
2. Append `references/lenses/performance.md` into `{LENS_CONTENT}` for `architecture-reviewer` (async/concurrency), `database-reviewer` (queries), and `frontend-reviewer` (rendering).
3. Populate `{REPOSITORY}`, `{PROJECT_INDEX}`, `{AGENT_RULES}`, `{BRANCH}`, `{BASE_BRANCH}`, `{TASK_CONTEXT}`, `{PATHS_TOUCHED}`, `{DIFF}`, `{COMPLEMENTARY_CONTEXT}`, and `{LENS_CONTENT}`.
4. **Launch ALL applicable agents in parallel** in a single turn.

# Phase 5: Aggregate & Deduplicate

→ Read `references/conflict-resolution.md` and `graph/severity-rules.yaml`.
1. **Clean Check**: If all agents report zero findings → use Clean Path in Phase 6.
2. **Verify Findings Against Source**: Before aggregating, verify every **Crítico** and **Importante** finding:
   - Read actual lines at `file:line`; discard or re-anchor if mismatched.
   - Check surrounding code for upstream validation, auth guards, transactions, or sibling tests.
   - Ensure line numbers reference the **NEW** file version. Downgrade plausible-but-unconfirmable runtime items one level and phrase as a question. (*Menor* findings skip re-verification).
3. **Deduplicate & Classify Severity**:
   - Deduplicate by `file:line`, keeping the more detailed finding (or higher-priority agent on ties).
   - Classify into **Crítico** (bugs, security flaws, data loss, broken builds), **Importante** (architecture drift, missing critical tests, N+1 queries), or **Menor** (readability, minor simplifications).
4. **Resolve Conflicts by Priority**:
   `security > architecture > business-logic > database > testing > simplicity > frontend > i18n > error-handling`
5. **Partition & Unify Voice**:
   - Separate **Change-related (PRIMARY)** findings in diff lines from **Pre-existing observations (SECONDARY)** in untouched surrounding code.
   - Aggregate positive patterns into **Pontos Fortes** and present in a **single unified reviewer voice** (never mention internal agent names).

# Phase 6: Present Results

→ **MANDATORY**: Read `references/output-and-posting-templates.md` and `references/remediation-protocol.md` to render the exact Markdown layout:
- **Clean Path**: Concise approval header + optional notable strengths + optional minor suggestions.
- **Findings Path**:
  1. **🛡️ Triagem de Risco e Raio de Explosão**: Classify 🔴 **Porta de Mão Única (Irreversível)** vs. 🟢 **Porta de Mão Dupla (Reversível)** + affected domains, contracts, migrations, and rollback viability.
  2. **🗺️ Visão Arquitetural das Alterações (Show Me)**: Mermaid diagram accelerating reviewer comprehension (never replacing full textual detail).
  3. **Resumo + Severity Sections (`Críticos`, `Importantes`, `Menores`)**: Omit empty sections; every item includes `Arquivo` (`file:line`), `O quê`, `Por quê`, `Correção` (valid code), and `💬` verbatim inline comment.
  4. **Pontos Fortes + Collapsible `Observações Gerais`** (pre-existing code) + **📋 Migration Plan** (for Phase 1.3 Single-File Mode only).
  5. **🛠️ Próximos Passos & Remediação Interativa**: Ask explicit permission before auto-fix commits, inline MR/PR comment posting, or scaffolding `coding-standards.md`.

# Phase 7: Post Comments (Optional)

Execute **ONLY** upon explicit user confirmation, following `references/output-and-posting-templates.md` (Section 4) and `references/platforms/{github,gitlab,bitbucket}.md`:
1. Pre-validate every `file:line` anchor against NEW-version diff hunks (fold out-of-hunk items into the general summary comment to prevent HTTP 422 batch rejection).
2. Post general summary first, then verbatim 💬 inline comments (batching 20 at a time on large reviews) and verify anchor creation.

# Constraints & Tone

- **"No issues found" is valid**: Never invent findings to justify a review.
- **Evidence & Accuracy**: Every finding requires `file:line` and an actionable code fix; never inflate nitpicks or deflate real risks.
- **Large diffs (>1000 lines)**: Warn and offer splitting by module/area before running full dispatch.
- **Safety**: NEVER run destructive commands (`rm -rf`, `git push --force`, `git reset --hard`) without confirmation; NEVER expose secrets/tokens in index files or comments; skip `.gitignore` and generated/lock files unless asked.
- **New vs. Modified Files**: Enforce full target migration conventions on NEW files; respect local conventions on modified legacy files unless modernization is requested.
- **Tone**: Senior architect pairing constructively — explain *why* (citing the principle violated), frame simplicity items as suggestions (*"considere"*, *"poderia simplificar"*), and celebrate strong engineering in *Pontos Fortes*.
