# Example: UX Discovery & Multi-Path Ideation

## Scenario 1 — Multi-Path UX Ideation for Bulk Invoice Reconciliation

**User Prompt:**
> "Precisamos redesenhar a tela de conciliação de faturas porque os operadores erram muito ao aprovar lotes grandes. Me ajude a explorar opções de UX."

**Expected Behavior:**
1. Silently checks the workspace for existing specs, components, or design tokens.
2. Uses `ask_question` 1-by-1 (with `(Recommended)` first) to resolve Bet Size (`Medium`), primary actor constraints, and whether partial batch approval is allowed.
3. Loads `references/ux-discovery-and-ideation.md`, builds a concise CSD Matrix, and presents **3 structurally distinct UX paths** (Inline Table Review vs. Split-Pane Exception Queue vs. Guided Step-by-Step Wizard) with explicit trade-offs and edge states (Empty, Loading, Partial Error).

---

## Scenario 2 — Research Synthesis from Usability Notes

**User Prompt:**
> "Aqui estão as notas brutas de 6 entrevistas com clientes sobre o onboarding. Organize em insights acionáveis."

**Expected Behavior:**
1. Activates `research-synthesis` mode and loads `references/research-synthesis.md`.
2. Extracts recurring patterns backed by anonymized verbatim quotes and exact frequencies (`4/6 participants`), marking any missing metadata as `not provided`.
