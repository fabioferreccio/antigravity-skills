# Example: Triaging an External Feature Request Issue

## User Prompt
> "Faça a triagem da issue #184 pedindo suporte a XML na API de exportação."

## Expected Agent Flow
1. Checks codebase for existing export formats and inspects `.out-of-scope/` for prior XML decisions.
2. Finds no prior rejection and confirms only JSON/CSV exporters exist.
3. Classifies as `enhancement` → `ready-for-agent`.
4. Produces a durable **Agent Brief** specifying the `Exporter` interface contract, XML serialization invariants, testable acceptance criteria, and explicit out-of-scope boundaries (no XSLT/schema validation) — without hardcoding brittle line numbers.
5. Asks confirmation before posting any label or comment to GitHub.
