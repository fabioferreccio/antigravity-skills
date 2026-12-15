---
name: local-ai-orchestrator
description: >
  Packages 5 local AI tools (AST, chunked read, Docker sandbox, patch, infra state)
  as TypeScript JSON Schemas. Do NOT use for general app architecture or cloud deploys.
compatibility: Requires Node.js >= 18 and pnpm/npm
metadata:
  version: "1.0.1"
  author: AI Assistant
  tags:
    - orchestrator
    - typescript
    - ollama
    - mcp
    - local-ai
  triggers:
    - load local tools
    - init local orchestrator
    - get schemas for ollama
  scope: workspace
  tools:
    - terminal
    - filesystem
  security:
    network: false
    filesystem: read-write
    terminal: sandboxed
---

# Goal

Aggregate the 5 local AI tool skills (`explore-codebase-ast`, `read-file-chunked`, `execute-in-sandbox`, `apply-structural-patch`, `query-homelab-state`) into a single cohesive TypeScript module exporting JSON Schemas and an async `executeTool` dispatcher for Ollama, Claude, or custom MCP loops.

# Package Structure

| File | Purpose |
|---|---|
| `package.json`, `tsconfig.json` | Package manifest, scripts, and CommonJS TypeScript build config |
| `src/index.ts` | Public entry point exporting `getToolSchemas` and `executeTool` |
| `src/domain/schemas.ts` | Strict JSON Schema definitions for all 5 tools |
| `src/infrastructure/executor.ts` | Safe `child_process` wrapper delegating to Python/Node scripts |
| `src/mcp-server.ts` | Local MCP server wrapper exposing the 5 tools |
| `src/test.ts` | Local smoke test runner |

# Usage

1. **Install & Build** (from this skill's directory `<skill-dir>`):
   ```bash
   cd "<skill-dir>" && pnpm install && pnpm run build
   ```
2. **Import in your AI loop**:
   ```typescript
   import { getToolSchemas, executeTool } from '<skill-dir>/dist';

   const schemas = getToolSchemas();
   const result = await executeTool('read_file_chunked', {
     filePath: 'src/app.ts',
     startLine: 1,
     endLine: 50,
   });
   ```
