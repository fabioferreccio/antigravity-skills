# AI Systems Architecture, Evals & Production ML Lifecycle

Actionable AI/ML engineering reference distilled from *AI Engineering* (Chip Huyen), *Designing Machine Learning Systems* (Chip Huyen), and *Hands-On Machine Learning* (Aurélien Géron).

---

## 1. Adaptation Ladder (Prompting → RAG → Fine-Tuning → Classical ML)

Always climb from lowest to highest operational cost, justifying each step with eval data:
1. **Classical ML (XGBoost / LightGBM / Logistic Regression):** Prefer over LLMs for tabular prediction, classification, fraud, or strict sub-20ms latency/cost budgets (*Hands-On ML*).
2. **Prompting & Context Engineering:** First baseline for generative/reasoning tasks (delegate prompt craft to `prompt-engineering`).
3. **RAG (Retrieval-Augmented Generation):** Use when the model needs **fresh, private, or verifiable external knowledge** (reduces hallucination without retraining).
4. **Fine-Tuning (LoRA / SFT / DPO):** Use when the model needs **consistent style/format, domain-specific behavior, or smaller/cheaper model distillation** — NOT as a substitute for a dynamic knowledge base.

---

## 2. Production RAG Architecture Checklist
- **Ingestion & Chunking:** Preserve semantic boundaries (headings/paragraphs), attach rich metadata (source, date, tenant/ACL), and enforce **tenant/permission filtering at retrieval time** (never post-generation).
- **Hybrid Retrieval + Reranking:** Combine dense embeddings + BM25 lexical search (RRF fusion), then apply a lightweight cross-encoder reranker on top-K candidates.
- **Groundedness & Citations:** Require verbatim source grounding and explicit `"not found in context"` fallback when retrieval confidence is low.

---

## 3. Evaluation-Driven Development (Chip Huyen)
- **Tier 1 (Deterministic / Fast):** Schema validity, regex/format checks, tool-call argument validation, citation existence, latency & token cost budgets.
- **Tier 2 (LLM-as-a-Judge):** Pairwise or binary rubric grading (Faithfulness, Relevance, Safety) calibrated against a human-labeled golden set to prevent judge bias.
- **Tier 3 (Online / Production):** Implicit user signals (thumbs, edits, retries, task completion), shadow deployments, and automated drift alerts (input/embedding distribution shift, refusal spikes).

---

## 4. Guardrails, Routing & Cost Control
- **Model Routing:** Route simple classification/extraction to fast/cheap models and complex reasoning to frontier models.
- **Defense in Depth:** Input guardrails (PII redaction, injection screening) + Output guardrails (schema validation, toxicity/PII leak checks) + bounded tool permissions.
