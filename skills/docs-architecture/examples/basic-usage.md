# Example: Auditing and Restructuring a TypeScript SDK Docs Site

## User Prompt
> "Nossa documentação em `docs/` está cheia de exemplos quebrados e páginas repetindo a mesma explicação. Como reorganizar e garantir no CI que não quebre mais?"

## Expected Agent Flow
1. Scans `docs/`, `src/index.ts` public exports, and `.github/workflows/`.
2. Maps current pages into `Quick start`, `Learn` (acyclic, zero forward mentions), `Guides`, and `Reference`.
3. Flags 3 undocumented public exports, 2 duplicated config tables, and broken internal links.
4. Proposes a redirect map for moved pages and scaffolds the 5 CI checks (typechecking snippets, export coverage, link resolution, cross-links, redirects) after user approval.
