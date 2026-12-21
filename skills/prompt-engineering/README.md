# prompt-engineering

> **Version**: 1.3.0 · **Scope**: workspace · **Author**: Fábio Ferreccio

## Overview

Universal **Hybrid Pre-Prompt Refiner** and **Prompt Architecture Studio** for refining any daily or engineering prompt on the fly, as well as designing, auditing, and optimizing single-LLM prompts and **Multi-Agent Orchestration Prompt Packs**. Built on a modular Progressive Disclosure knowledge base covering 2022–2026 prompt and context engineering techniques.

## When to Use

- Using `/prompt-engineering <your raw request>` as a **pre-prompt** to automatically apply the best prompting technique before execution (universal: writing, analysis, research, coding, strategy).
- Designing robust system prompts or **Multi-Agent Wave Prompt Packs** (Coordinator + Self-Contained Workers + Adversarial Critic).
- Eliminating hallucinations, instruction conflicts, or ambiguity using modern techniques (Reasoning-Model framing, CoVe, CoD, Self-Refine, Context Engineering).
- Compressing token costs, optimizing prompt caching prefixes, or porting architectures across OpenAI/GPT, Reasoning Models, Claude (XML), and Gemini/Antigravity.

## When NOT to Use

- Direct application code reviews or refactoring (use `engineering-review` or `software-design-review`).
- Full repository feature scoping and PRDs (use `feature-specification` or `product-manager`).

## Installation

```bash
# Workspace
npx github:fabioferreccio/antigravity-skills install prompt-engineering

# Global (Antigravity + Claude Code)
npx github:fabioferreccio/antigravity-skills install prompt-engineering --all-clients --global
```

## Usage

1. **Hybrid Pre-Prompt Mode (Default Prefix)**:
   - **Clear & Bounded prompts**: Automatically selects the best technique, refines internally, and executes immediately with a 1-line technique tag.
   - **Complex or Ambiguous prompts**: Shows the refined prompt + chosen technique and asks for confirmation before executing.
2. **Progressive Disclosure Knowledge Base**:
   - `references/techniques.md`: Classic + modern 2024–2026 techniques (Reasoning Goal-First, CoVe, CoD, Self-Refine, Meta-Prompting, ReAct, Structured Outputs).
   - `references/context-and-model-guides.md`: Context Engineering (Two-Load Budget, Lost-in-the-Middle, Prompt Caching), provider guides, and Prompt Injection hardening.
   - `references/multi-agent-prompt-packs.md`: 1-by-1 Discovery and Coordinator/Worker/Critic wave packs.

## Limitations

- Prompt performance still requires empirical validation against real domain edge cases.
- Operates strictly offline (`network: false`); market references are curated locally in `references/`.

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
