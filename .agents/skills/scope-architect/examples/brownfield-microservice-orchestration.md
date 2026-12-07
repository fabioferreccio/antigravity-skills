# Example 2: Technical Brownfield Refactoring & Multi-Agent Wave Orchestration

## Scenario

A Staff/Tech Lead wants to replace synchronous PDF invoice generation in an API endpoint (which currently causes 30s HTTP timeouts under load) with an asynchronous status-tracked workflow.

**User Initial Prompt**:
> *"Nosso endpoint `POST /invoices/generate` está dando timeout em pico. Use o scope-architect para fechar todas as pontas comigo e gerar o plano completo de steps e subagentes."*

---

## Step-by-Step Skill Execution

### Phase 0: Silent Codebase Reconnaissance
- Reads `src/invoices/invoices.controller.ts`, `docker-compose.yml` (detects Redis 7 already provisioned for caching, BullMQ not yet installed, AWS S3 SDK configured in `src/storage/`).
- Detects mobile app + external partner webhook consumers calling `POST /invoices/generate`.

---

### Phase 1: Adaptive Decision-Tree Interview (Mode B — Technical / Architectural Framing)

- **Turn 1 (Contract Compatibility — Parent Node)**:
  - *Question*: *"Vi que `POST /invoices/generate` hoje devolve `200 OK` com o binário PDF direto, e há consumidores externos. Podemos mudar para `202 Accepted` com `jobId` + polling/webhook, ou precisamos manter retrocompatibilidade?"*
  - *Options*:
    1. `(Recommended) Versionar ou suportar modo assíncrono em POST /v2/invoices/generate (202 Accepted + S3 presigned URL), mantendo /v1 com deprecation header por 30 dias`
    2. `Alterar POST /invoices/generate diretamente para 202 Accepted (breaking change coordenado com o front)`
  - *User chooses*: Option 2 (confirms only their own React SPA consumes it and can be updated in the same PR).

- **Turn 2 (Delivery Notification Mechanism)**:
  - *Question*: *"Como o React SPA está no mesmo monorepo e o Redis 7 já existe no docker-compose, como prefere entregar o status de conclusão ao usuário no front?"*
  - *Options*:
    1. `(Recommended) Fila BullMQ no Redis existente + Server-Sent Events (SSE) ou polling leve de 2s com fallback de link por e-mail se o usuário fechar a aba`
    2. `WebSockets dedicados (Socket.io) bidirecionais`
  - *User chooses*: Option 1 (polling 2s + email fallback if user leaves).

- **Turn 3 (Retention, Security & Idempotency — Final Branch)**:
  - *Question*: *"Para o PDF gerado no S3 e retentativas em caso de queda do worker, confirma estas regras de segurança e retenção?"*
  - *Options*:
    1. `(Recommended) URL pré-assinada do S3 expirando em 15 min (validando tenantId antes de assinar) + deduplicação por hash dos dados da fatura por 24h`
    2. `Armazenar URL permanente autenticada apenas por UUID`
  - *User chooses*: Option 1.

---

### Phase 2–4: Locked Scope & Conflict-Free Wave Plan

1. **Writes `docs/plans/async-invoice-generation-scope.md`** (`REQ-01..REQ-05`, `AC-01..AC-06`).
2. **Writes `docs/plans/async-invoice-generation-plan.md` + Interactive Session Plan Artifact**:
   - **Wave 1 (`AG-01: Contract & Queue Infrastructure`)**: Updates `InvoiceJob` schema, shared OpenAPI/Zod DTOs (`202 Accepted` payload + `GET /invoices/jobs/:id` contract), and BullMQ Redis connection module.
   - **Wave 2 (Parallel)**:
     - `AG-02: Worker & S3 Presign Engineer` (`src/invoices/workers/**`, `src/invoices/s3-presign.service.ts`) — isolated from frontend.
     - `AG-03: SPA Polling & UX Engineer` (`web/src/pages/invoices/**`) — implements progress state, 2s polling with backoff, and "Enviaremos por e-mail se você sair" banner.
   - **Wave 3 (`AG-04: Concurrency & Tenant-Isolation QA`)**: Verifies cross-tenant IDOR protection on `GET /invoices/jobs/:id`, duplicate request deduplication, and worker crash recovery.

### Phase 5: Checkpointed Execution (Post-Approval)
After the Tech Lead clicks **Proceed / Approve**:
1. Executes Wave 1 → runs `pnpm --filter @app/contracts typecheck` (PASS).
2. Dispatches `AG-02` and `AG-03` in parallel → zero git/file conflicts because write globs are strictly disjoint.
3. Dispatches `AG-04` → runs integration tests including cross-tenant `403 Forbidden` check → all green.
4. Marks `docs/plans/async-invoice-generation-plan.md` as `COMPLETED` and publishes `walkthrough.md`.
