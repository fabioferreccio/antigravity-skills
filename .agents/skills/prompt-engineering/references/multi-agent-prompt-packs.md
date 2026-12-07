# Decision-Tree Discovery & Multi-Agent Orchestration Prompts

This module upgrades `prompt-engineering` from single-prompt generation to **adaptive 1-by-1 discovery** and **multi-agent wave prompt synthesis**.

---

## 1. Adaptive 1-by-1 Decision-Tree Discovery

Instead of dumping 5 generic questions at once:
1. **Workspace Recon First**: If designing prompts for an existing codebase/agent repo, scan existing system prompts, tool schemas, MCP configs, and model SDKs silently first.
2. **One Branch per Turn**: Ask **1 focused question at a time** in PT-BR, always putting your `(Recommended)` choice first with a 1-sentence engineering justification:
   - *Branch 1*: Output Determinism & Consumer (Human UI vs. Strict JSON Parser / Tool Call).
   - *Branch 2*: Target Model Family & Token/Latency Budget (GPT / Claude XML / Gemini Skills).
   - *Branch 3*: Single-Agent vs. Multi-Agent Pipeline (Planner → Parallel Workers → Adversarial Critic).
   - *Branch 4*: Failure Modes, Untrusted Input Surface & Injection Guardrails.

---

## 2. Multi-Agent Orchestration Prompt Pack (`Multi-Agent Wave Pack` Mode)

When a user's workflow spans multiple distinct cognitive phases or parallel tasks, compile a **Multi-Agent Prompt Pack** rather than a bloated monolithic prompt:

1. **Coordinator / Router System Prompt**:
   - Owns state, decomposes work into DAG waves, enforces zero-overlap boundaries, and validates worker outputs.
2. **Self-Contained Worker Subagent Brief Templates**:
   - Because subagents boot with zero prior chat memory, every worker prompt template MUST specify:
     - `<role_and_mission>`: Narrow specialist scope.
     - `<input_contract>`: Exact artifacts/JSON fields passed in.
     - `<ownership_boundaries>`: Explicit allowed actions/files and hard prohibitions (`NEVER touch...`).
     - `<output_schema>`: Deterministic JSON or Markdown schema + verification command.
3. **Adversarial Critic / Judge Prompt**:
   - Dedicated falsification prompt that attempts to refute worker outputs against acceptance rubrics before final delivery.
