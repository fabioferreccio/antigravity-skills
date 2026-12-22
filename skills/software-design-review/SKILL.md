---
name: software-design-review
description: >
  Reviews and refactors software structure using Clean Architecture and Deep
  Modules principles. Do NOT use for PR bug sweeps, database tuning, or frontend styling.
compatibility: Requires workspace read access to inspect source modules and dependencies.
metadata:
  version: "1.2.0"
  author: Fábio Ferreccio
  tags:
    - architecture
    - clean-architecture
    - deep-modules
    - ddd
    - modularity
    - refactoring
  triggers:
    - review module boundaries
    - apply clean architecture
    - eliminate shallow pass-throughs
    - audit dependency direction
    - design deep modules
  scope: workspace
  tools:
    - filesystem
    - terminal
  security:
    network: false
    filesystem: read
    terminal: sandboxed
---

# Goal

Evaluate and improve module boundaries, dependency direction, and abstraction depth by combining Clean Architecture layer discipline with John Ousterhout's Deep Modules design lens.

# Language

- **User interaction & diagnoses:** Brazilian Portuguese (PT-BR).
- **Code, diagrams, and architectural terms:** English.

# Context Loading (Load Only Matching References)

Always inspect existing project conventions first. Load **only** the reference files matching the task:

| Design Lens / Topic | Reference Files |
|---|---|
| **Dependency graph** | `graph/dependency-rules.mermaid` |
| **Deep Modules & Complexity** | `references/philosophy-of-design.md`, `references/seams-and-leverage.md`, `references/refactoring-recipes.md`, `references/deep-modules.md` |
| **Clean Arch Core Layers** | `references/layers.md`, `references/entities.md`, `references/use-cases.md`, `references/orchestrators.md`, `references/adapters-drivers.md` |
| **Principles, DDD & Patterns** | `references/dependency-principles.md`, `references/solid.md`, `references/ddd.md`, `references/patterns.md`, `references/contracts-catalog.md` |
| **Cross-Cutting & Quality** | `references/cqrs-events.md`, `references/error-handling.md`, `references/observability.md`, `references/testing.md`, `references/anti-patterns.md` |

# Procedure

1. **Select Lens & Scope Proportionally:**
   - If no target module is named, scan `git log` churn hotspots first (YAGNI scoping).
   - **Clean Architecture & Dependency Mode**: Audit layer boundaries, ports/adapters, DIP violations (`graph/dependency-rules.mermaid`), domain invariants, and Saga/Orchestrator needs. Apply the **4-Tier Dependency Matrix** (in-process → merge; local-substitutable → internal seam; remote-owned → Ports & Adapters; true external → injected port) and PoEAA/Pragmatic checks (**Domain Model vs. Transaction Script**, **Law of Demeter**, **Tell Don't Ask**, **Orthogonality**).
   - **Deep Modules & Simplification Mode**: Detect shallow pass-through chains (`Controller -> Service -> Manager -> Helper`), information leakage, and tautological mock-heavy tests. Apply the **Deletion Test** (if deleting a module makes complexity vanish, it was pass-through), **Seam Cardinality Rule** (*1 adapter = hypothetical indirection; 2 adapters = real seam*), **Rejected Framings** (*depth ≠ LOC ratio; interface ≠ type signature alone*), and **Replace-Don't-Layer Testing** (delete shallow unit tests once interface tests exist).
   - **Design It Twice (Optional for High-Leverage Interfaces):** Spawn 3–4 parallel fresh-context subagents with contrasting design constraints, compare on depth/locality/seam placement, and deliver an opinionated recommendation.
2. **Respect Existing Architecture:** Do NOT impose Clean Architecture boilerplate or split simple modules if the codebase follows a simpler idiomatic pattern that already hides complexity well.
3. **Diagnostic Blueprint:** Present (a) current dependency/call-chain diagnosis with exact `file:line` evidence, (b) target deep/decoupled boundary, (c) hidden complexity / invariants, and (d) incremental refactoring steps.
4. **Approval Gate:** Ask explicit user confirmation before refactoring or writing files.

# Contract

- **Input**: Target module, directory, or design question.
- **Output**: Architecture/depth diagnosis and incremental refactoring blueprint.
- **Stop if**: Evidence from source files is unavailable — inspect files before recommending structural rewrites.
