# Phase 6 Output Templates & Phase 7 Platform Posting Protocol

Load this reference during **Phase 6 (Present Results)** and **Phase 7 (Post Comments)** to format the review report and anchor inline MR/PR comments accurately.

---

## 1. Phase 6: Clean Path Template (No Findings or Only Minor Suggestions)

```markdown
## Revisão de Código — {BRANCH_OR_MR_TITLE}

✅ **Código aprovado — sem problemas encontrados.**

{OPTIONAL_POSITIVE_SUMMARY}

{OPTIONAL_MINOR_SUGGESTIONS}
```

- `{OPTIONAL_POSITIVE_SUMMARY}`: 1–2 sentences on what was done well. Include only if there are genuinely notable patterns.
- `{OPTIONAL_MINOR_SUGGESTIONS}`: Non-blocking suggestions, clearly framed as optional improvements.

---

## 2. Phase 6: Findings Path Template

```markdown
## Revisão de Código — {BRANCH_OR_MR_TITLE}

### 🛡️ Triagem de Risco e Raio de Explosão
- **Decisão**: 🔴 **Porta de Mão Única (Irreversível)** | 🟢 **Porta de Mão Dupla (Reversível)**
- **Justificativa**: {1-2 sentences on reversibility, risk to production, rollback complexity}
- **Raio de Explosão (Blast Radius)**:
  - **Domínios Afetados**: `{domain-1}`, `{domain-2}`
  - **Contratos & APIs**: `{stable | breaking changes detected | none}`
  - **Dados & Migrations**: `{safe | lock risk | table rewrite | none}`
  - **Plano de Rollback Viável**: `{Sim, git revert imediato | Não, requer script de rollback de dados}`

### 🗺️ Visão Arquitetural das Alterações (Show Me)
{Mermaid flowchart, sequence diagram, or state diagram illustrating the changes, module boundaries, or affected flow}

```mermaid
graph LR
  subgraph Before
    A[Component A] --> B[Component B]
  end
  subgraph After
    A --> C[New Adapter]
    C --> B
  end
```

> **Atenção:** O diagrama visual serve para acelerar a compreensão cognitiva do revisor, mas **NÃO substitui nem inibe o detalhamento textual**. Todas as explicações e análises abaixo são mantidas na íntegra.

### Resumo
{2-4 sentences. Overall health assessment. Direct. No filler.}

### Críticos (Deve Corrigir)
{Bugs, security risks, data at risk, broken functionality, failing tests}

### Importantes (Deveria Corrigir)
{Architecture issues, convention violations, missing test coverage, query performance}

### Menores (Oportunidade de Melhoria)
{Style, simplicity suggestions, minor optimizations}

### Pontos Fortes
{Positive observations, good patterns reinforced}

### Observações Gerais
<details><summary>Issues found in surrounding code (not in your changes)</summary>

{Pre-existing issues organized by severity}

</details>

---

### 🛠️ Próximos Passos & Remediação Interativa

{If safe auto-fixable items exist (lint, imports, formatting, style conventions):}
> Foram identificados **{N} ajustes automáticos seguros** elegíveis para correção direta.

**Como deseja proceder?**
1. **Aplicar correções seguras via commit**: Deseja que eu aplique essas correções diretamente em um commit nesta branch? *(Sim / Não)*
2. **Publicar comentários no MR/PR**: Deseja que eu publique os apontamentos detalhados diretamente como comentários inline na plataforma? *(Sim / Não)*
{If standards_file_missing == true:}
3. **Padrões de Código**: Notei que o projeto não possui um arquivo `coding-standards.md`. Deseja que eu gere um arquivo inicial baseado nos padrões identificados nesta revisão? *(Sim / Não)*
```

### Finding Item Structure

```markdown
- **Arquivo:** `path/to/file.ext:42`
- **O quê:** {what was found — clear, specific}
- **Por quê:** {why it matters — principle or rule violated}
- **Correção:** {concrete fix with code snippet}
- 💬 `{Suggested inline comment text for posting}`
```

**Mandatory Output Rules:**
- Only include severity sections that actually have findings (never output empty headings).
- Code snippets in fixes must be syntactically valid and directly applicable.
- Every finding must carry a `file:line` anchor — zero vague references.
- The 💬 comment text is posted verbatim inline on the MR/PR if the user confirms.
- **Never perform auto-commits or comment postings unilaterally** without explicit user confirmation.

---

## 3. Single-File Mode Addendum: Migration Plan

Single-file reviews (Phase 1.3) append a **📋 Migration Plan** section after *Pontos Fortes*, ordering steps from lowest to highest risk:

```markdown
### 📋 Migration Plan

| Step | Risk | Action | Impact |
|---|---|---|---|
| 1 | 🟢 Low | {smallest safe change} | {behavioral impact} |
| 2 | 🟡 Medium | {change requiring caller audit} | {behavioral impact} |
| 3 | 🔴 High | {change altering contracts or behavior} | {behavioral impact} |

> **Recomendação:** {which steps to batch together, which deserve isolated PRs}
```

*(Diff-based reviews on MRs/branches omit this section because the change is already in flight).*

---

## 4. Phase 7: Inline Comment Posting & Anchor Pre-Validation Protocol

Only execute after explicit user confirmation. Load `references/platforms/github.md`, `references/platforms/gitlab.md`, or `references/platforms/bitbucket.md`.

1. **Tool Detection Priority**:
   - **MCP tools available** → use MCP (fastest, most reliable).
   - **CLI available** (`gh` for GitHub, `glab` for GitLab) → use CLI commands.
   - **Neither available** → generate a ready-to-run `curl` script for manual execution.
2. **Comment Types**:
   - **General comment**: Top-level MR/PR summary (*Resumo* section).
   - **Anchored inline comments**: Specific diff lines using the verbatim 💬 text from each finding.
3. **Anchor Pre-Validation (Prevents HTTP 422 Batch Failures)**:
   - Check every inline comment's `file:line` against the diff hunks: the line MUST appear as an added or context line in the NEW version of the file.
   - GitHub's batch review endpoint rejects the ENTIRE review with HTTP 422 if even one comment fails to anchor. Fold any non-diff-hunk comment into the general summary comment with its `file:line` reference.
4. **Posting & Verification**:
   - Post general summary comment first, then anchored inline comments verbatim.
   - Verify anchoring (`type == "DiffNote"` on GitLab; on GitHub HTTP 422, retry individually to isolate any failing anchor) and report any failure with its `file:line`.
5. **Large Review Batching (>20 inline comments)**:
   - Post the first 20 comments, pause, and ask: *"Postei 20 de {TOTAL} comentários. Quer que eu continue com os próximos?"*
