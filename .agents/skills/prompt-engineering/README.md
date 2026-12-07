# prompt-engineering

> **Version**: 1.1.0 · **Scope**: workspace · **Author**: Fábio Ferreccio

## Overview

Elite interactive prompt engineering system for designing, auditing, optimizing, and evolving single-LLM prompts and **Multi-Agent Orchestration Prompt Packs**. Combines silent workspace reconnaissance, **1-by-1 decision-tree discovery** (with `(Recommended)` defaults), and deterministic Coordinator/Worker/Critic I/O contracts.

## When to Use

- Designing robust system prompts or **Multi-Agent Wave Prompt Packs** (Coordinator + Self-Contained Workers + Adversarial Critic).
- Eliminating hallucinations, instruction conflicts, or ambiguity in existing prompts.
- Compressing token costs without losing accuracy.
- Porting prompt architectures across OpenAI/GPT, Claude (XML), and Gemini/Antigravity.

## When NOT to Use

- Simple one-off factual questions where prompt architecture is not requested.
- Full repository feature scoping and code implementation (use `scope-architect` or `spec-driven-development`).

## Installation

```bash
# Workspace
npx github:fabioferreccio/antigravity-skills install prompt-engineering

# Global (Antigravity + Claude Code)
npx github:fabioferreccio/antigravity-skills install prompt-engineering --all-clients --global
```

## Usage

1. **Silent Recon & 1-by-1 Discovery**: Inspects existing repo prompts/tools silently and asks one high-leverage question at a time in PT-BR with `(Recommended)` options.
2. **Multi-Agent Cognitive Simulation**: Simulates Architect, Diagnostician, Orchestration Divider, Optimizer, Model Specialist, and Security Analyst.
3. **Delivery**: Outputs copy-ready English prompts (or Multi-Agent Wave Packs with strict I/O boundaries) alongside PT-BR architectural rationale.

## Limitations

- Prompt performance still requires empirical validation against real domain edge cases.
- Model-specific heuristics evolve alongside new frontier model releases.

## Security

| Access | Level |
|---|---|
| Filesystem | `read-write` |
| Terminal | `sandboxed` |
| Network | `false` |

## Changelog

See the main [CHANGELOG.md](../../../CHANGELOG.md) for version history.

## License

[MIT](../../../LICENSE)
