# Prompt Engineering Techniques & Market Reference Catalog (2022–2026)

On-demand knowledge base for the `prompt-engineering` skill. Covers classic prompting, reasoning-model paradigms, verification loops, meta-prompting, and structured generation.

---

## 1. Foundational Techniques

### 1.1 Zero-Shot Prompting
- **Mechanism**: Direct task instruction without examples.
- **When to Use**: Well-defined tasks on frontier models where role, constraints, and output format are explicit.
- **Anti-Pattern**: Vague 1-liners ("Summarize this") without audience, length, or format.

### 1.2 Few-Shot & Multishot Prompting
- **Mechanism**: Providing 2–5 diverse `Input → Output` exemplars covering edge cases.
- **When to Use**: Strict formatting, tone matching, classification boundaries, or domain-specific transformations.
- **Anti-Pattern**: Homogeneous examples that bias the model toward a single pattern or waste context on reasoning models.

### 1.3 Role / Persona Framing
- **Mechanism**: Grounding vocabulary, depth, and decision criteria in a concrete domain role (e.g., "Principal SRE auditing Kubernetes manifests").
- **When to Use**: Advisory, review, or creative tasks where domain heuristics matter.
- **Anti-Pattern**: Abstract personas ("Act as a genius") or theatrical role-play that inflates prose.

---

## 2. Reasoning & Decomposition Techniques

### 2.1 Reasoning-Model Prompting (Goal-First / Constraint-First)
- **Mechanism**: For native reasoning models (OpenAI o1/o3/o4-mini, DeepSeek-R1, Claude Extended Thinking, Gemini Thinking), specify the **end goal, hard constraints, success criteria, and output format** — and **omit** manual step-by-step CoT scaffolding.
- **When to Use**: Complex math, architecture, debugging, multi-constraint planning on reasoning models.
- **Anti-Pattern**: Forcing "think step-by-step" or rigid scratchpad templates on reasoning models (degrades internal search and wastes reasoning tokens).

### 2.2 Chain-of-Thought (CoT) & Zero-Shot CoT
- **Mechanism**: Asking standard (non-reasoning) models to externalize intermediate steps (e.g., `<thinking>` block) before the final answer.
- **When to Use**: Multi-step logic, math, or causal analysis on fast/standard models (e.g., GPT-4o-mini, Haiku, Flash).
- **Anti-Pattern**: Using CoT for simple factual lookups, creative writing, or native reasoning models.

### 2.3 Step-Back Prompting
- **Mechanism**: Instructing the model to first abstract high-level principles, invariants, or domain rules before solving the specific instance.
- **When to Use**: Debugging, physics/engineering, policy interpretation, or tasks prone to getting lost in local details.

### 2.4 Least-to-Most & Prompt Chaining
- **Mechanism**: Decomposing a large problem into sequential sub-problems where each step's verified output feeds the next.
- **When to Use**: Multi-stage workflows (extract → analyze → synthesize → format) that exceed single-pass reliability.

### 2.5 Tree of Thoughts (ToT) & Skeleton-of-Thought (SoT)
- **ToT**: Exploring multiple reasoning branches and pruning weak paths with an explicit evaluator/rubric. Best for high-stakes strategy or search problems.
- **SoT**: Generating a concise outline/skeleton first, then expanding sections in parallel. Best for latency-sensitive long-form generation.

### 2.6 Self-Consistency
- **Mechanism**: Sampling multiple independent reasoning paths and selecting the consensus answer.
- **When to Use**: High-stakes deterministic tasks (math, code verification, classification) where accuracy justifies 3x–5x token cost.

---

## 3. Verification, Refinement & Density Techniques

### 3.1 Chain-of-Verification (CoVe)
- **Mechanism**: 4-step loop: (1) Draft initial response → (2) Generate independent verification questions targeting factual/logical claims → (3) Answer verification questions without bias → (4) Produce revised final response.
- **When to Use**: Factual research, legal/medical/compliance summaries, and anti-hallucination pipelines.

### 3.2 Self-Refine / Reflexion
- **Mechanism**: Iterative `Generate → Critique against explicit rubric → Refine` loop (capped at 1–2 iterations).
- **When to Use**: Code generation, executive writing, UX copy, and rubric-graded outputs.
- **Anti-Pattern**: Unbounded refinement loops or vague self-critique ("make it better") without a concrete checklist.

### 3.3 Chain-of-Density (CoD)
- **Mechanism**: Iteratively rewriting a summary at fixed length while fusing missing salient entities each pass until information density peaks without losing readability.
- **When to Use**: Executive briefs, meeting digests, technical abstracts, and news synthesis.

### 3.4 Rubric-Based / Constitutional Self-Critique
- **Mechanism**: Embedding an explicit pass/fail rubric (3–5 binary criteria) that the model must satisfy before emitting the final output.
- **When to Use**: Tone compliance, safety alignment, and consistent LLM-as-a-Judge scoring.

---

## 4. Agentic, Tool-Use & Meta-Prompting Techniques

### 4.1 ReAct & Plan-and-Execute
- **ReAct**: Interleaving `Thought → Action (Tool) → Observation` for dynamic environments.
- **Plan-and-Execute**: Producing an upfront step graph before tool execution to prevent thrashing and premature completion.

### 4.2 Meta-Prompting & Pre-Prompt Refinement (APE / DSPy Principles)
- **Mechanism**: Using a structured meta-prompt to transform a raw user request into a task-optimal prompt by declaring: (a) signature (`Input → Output`), (b) optimal technique selection, (c) explicit constraints/rubric, and (d) target-model syntax.
- **When to Use**: Daily prompt refinement (Pre-Prompt mode), standardizing team prompts, and bootstrapping production templates.

### 4.3 Structured Outputs & Constrained Decoding
- **Mechanism**: Enforcing strict JSON Schema / TypeScript interfaces / tool-call schemas with explicit `enum`, `required`, and `additionalProperties: false`.
- **When to Use**: Any downstream programmatic consumer, API extraction, or multi-agent handoff.

### 4.4 RAG / Grounded Context Injection
- **Mechanism**: Isolating retrieved evidence inside explicit delimiters (`<evidence>...</evidence>`), requiring inline citations, and enforcing an explicit abstention rule (`"Not found in provided context"`).
- **When to Use**: Knowledge-base Q&A, document analysis, and compliance audits.

---

## 5. Comparative Selection Matrix

| Technique | Best For | Model Fit | Cost / Latency | Primary Risk |
|---|---|---|---|---|
| **Zero-Shot (Structured)** | Clear, well-bounded daily tasks | All frontier models | Low / Low | Ambiguity if constraints missing |
| **Few-Shot** | Strict style, format, edge-case classification | Standard & fast models | Medium / Low | Overfitting to examples |
| **Reasoning Goal-First** | Hard logic, architecture, debugging | o1/o3, R1, Extended Thinking | High / High | Over-specifying CoT hurts |
| **CoT / Step-Back** | Multi-step logic on non-reasoning models | Standard / fast models | Medium / Medium | Token overhead on trivial tasks |
| **CoVe (Verification)** | Fact-heavy, zero-hallucination outputs | All models | High / High | Extra verification passes |
| **Chain-of-Density (CoD)** | High-signal executive summaries | All models | Medium / Medium | Over-packing hurts readability |
| **Self-Refine / Rubric** | Code, writing, strict quality gates | All models | Medium / Medium | Needs binary rubric + retry cap |
| **Meta-Prompt / Pre-Prompt** | Refining raw user prompts into optimal specs | All models | Low–Med / Low | Over-engineering trivial requests |
| **Structured Outputs** | APIs, parsers, multi-agent handoffs | All models | Low / Low | Rigid schema hides nuance |
| **RAG Grounded** | Document Q&A, private knowledge | All models | Medium / Medium | Garbage-in retrieval |
