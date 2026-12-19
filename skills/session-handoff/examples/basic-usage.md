# Example: Handing Off a Multi-Wave Refactor to a Fresh Agent

## User Prompt
> "A conversa ficou longa após fecharmos a Wave 2. Gere um handoff limpo para eu continuar a Wave 3 em uma nova sessão."

## Expected Agent Flow
1. Checks current branch and latest commit without copying large diffs.
2. Redacts any tokens/PII from session notes.
3. Writes `%TEMP%/handoff-wave3-20261219.md` containing:
   - Timestamp + Temporal Decay Warning (`verify git status and branch before editing`).
   - Completed waves vs. remaining Wave 3 checklist.
   - Primary-source file pointers (`README.md`, `config/plugin-bundles.json`).
   - Suggested Skills (`skill-creator`, `skill-registry-audit`).
   - Immediate next command.
4. Returns the temp path and a ready-to-paste starter prompt in PT-BR.
