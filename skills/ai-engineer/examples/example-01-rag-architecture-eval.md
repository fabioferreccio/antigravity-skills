# Example 01: RAG Architecture & Evaluation Harness for B2B Support

## Input
> "Queremos colocar um assistente de IA respondendo dúvidas dos clientes sobre nossos contratos PDF que mudam toda semana. Devemos fazer fine-tuning ou RAG? Como garantir que ele não alucine?"

## Expected Output (Summary)
- **Decisão (Adaptation Ladder):** **RAG** (não fine-tuning), pois contratos mudam semanalmente e exigem citações verificáveis + controle de acesso por cliente (*tenant ACL*).
- **Arquitetura RAG:** Ingestão com chunking semântico + metadados (`tenant_id`, `contract_version`), busca híbrida (BM25 + vetorial) + reranker, filtro de permissão **antes** da geração e fallback explícito `"não encontrado no contrato"`.
- **Eval Harness (Chip Huyen):** Golden set de 50 perguntas reais; Tier 1 determinístico (JSON válido, citação existente, zero vazamento cross-tenant) + Tier 2 LLM-as-a-Judge calibrado para *Faithfulness*.
