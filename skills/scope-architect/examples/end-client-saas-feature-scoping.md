# Example 1: End-Client SaaS Feature Scoping (Non-Technical Client → Multi-Agent Delivery)

## Scenario

A non-technical SaaS founder asks for a "customer self-service refund request flow" in an existing e-commerce workspace (Next.js + NestJS + Prisma + Stripe).

**User Initial Prompt**:
> *"Preciso que meus clientes consigam pedir reembolso sozinhos pelo painel, porque meu suporte está sobrecarregado. Me faça perguntas até fechar tudo sem dúvidas e depois monte o planejamento completo com os steps e agentes para a IA executar."*

---

## Step-by-Step Skill Execution

### Phase 0: Silent Codebase Reconnaissance
Before asking anything, `scope-architect` inspects the workspace:
- `package.json`: Monorepo (`apps/api` NestJS + Prisma, `apps/web` Next.js App Router, Vitest + Playwright).
- `prisma/schema.prisma`: Finds `Order` (`PENDING`, `PAID`, `CANCELED`), `OrderItem`, `User` (`CUSTOMER`, `ADMIN`), and `stripePaymentIntentId`.
- **Result**: The agent does **not** ask what stack, database, or payment gateway is used.

---

### Phase 1: Adaptive Decision-Tree Interview (Mode A — End-Client Business Framing)

The agent walks the decision tree **one question per turn** in accessible PT-BR:

- **Turn 1 (Eligibility & Window)**:
  - *Question*: *"Vi que seus pedidos já registram data de pagamento via Stripe. Qual deve ser o prazo e a regra para um cliente poder pedir reembolso sozinho?"*
  - *Options*:
    1. `(Recommended) Até 7 dias corridos após o pagamento (CDC Art. 49) apenas para pedidos com status Pago`
    2. `Até 30 dias após o pagamento para qualquer pedido pago`
    3. `Sem limite automático de dias — todos vão para fila de análise`
  - *Client chooses*: Option 1.

- **Turn 2 (Approval Policy — Child of Turn 1)**:
  - *Question*: *"Para pedidos dentro desses 7 dias, o estorno no cartão/PIX deve acontecer na hora ou passar por aprovação da sua equipe?"*
  - *Options*:
    1. `(Recommended) Híbrido por alçada: estorno automático imediato até R$ 300; acima disso entra em fila de aprovação do Admin`
    2. `100% automático para qualquer valor dentro dos 7 dias`
    3. `100% manual — cliente abre o pedido no painel e o Admin clica em aprovar`
  - *Client chooses*: Option 1.

- **Turn 3 (Full vs. Partial & Duplicate Protection)**:
  - *Question*: *"O cliente pede reembolso do pedido inteiro ou pode escolher itens separados? E se ele tentar clicar duas vezes?"*
  - *Options*:
    1. `(Recommended) Apenas reembolso integral do pedido nesta versão (com bloqueio imediato do botão após o 1º envio para impedir estorno duplicado)`
    2. `Permitir escolher itens específicos (reembolso parcial)`
  - *Client chooses*: Option 1.

- **Turn 4 (Failure Handling & Explicit Non-Goals — Final Branch)**:
  - *Question*: *"Se a operadora (Stripe) estiver instável na hora do estorno automático, qual comportamento prefere? E confirma que troca de produto/logística reversa fica fora desta entrega?"*
  - *Options*:
    1. `(Recommended) Registrar o pedido como 'Em processamento', tentar reprocessar em segundo plano automaticamente e avisar o Admin se falhar 3 vezes — mantendo logística física fora desta versão`
    2. `Mostrar erro na tela e pedir para o cliente tentar mais tarde`
  - *Client chooses*: Option 1.

**Ambiguity Score reaches `0` across all 7 pillars.**

---

### Phase 2: Scope Lock (`docs/plans/self-service-refunds-scope.md`)

`scope-architect` writes the deterministic English contract translating business choices into engineering invariants:
- `REQ-01`: Eligibility restricted to `Order.status == 'PAID'` and `now - paidAt <= 7 days` (UTC timestamp comparison).
- `REQ-02`: Orders `<= 30000` cents auto-execute Stripe refund via idempotency key `refund_${orderId}`; orders `> 30000` cents transition to `PENDING_ADMIN_APPROVAL`.
- `REQ-03`: Unique database constraint on `RefundRequest.orderId` prevents duplicate full-order refund creation under concurrent requests.
- `REQ-04`: Transient Stripe 5xx/network failures enqueue a retry job (max 3 exponential attempts) before alerting Admin.
- `NG-01`: Partial item-level refunds and physical return-shipping label generation are explicitly out of scope.

---

### Phase 3 & 4: Master Multi-Agent Plan (`docs/plans/self-service-refunds-plan.md` + Interactive Session Artifact)

Classified as **🔴 One-Way Door** (mutates financial ledger & triggers live Stripe refunds + Prisma migration).

**Agent Roster & Wave Topology**:
- **Wave 1 (`AG-01: Domain & Schema Architect`)** — Sequential:
  - Owns `prisma/schema.prisma`, migration, `packages/contracts/refund.ts`, and pure `RefundPolicy` domain entity + unit tests.
- **Wave 2 (Parallel — Zero File Overlap)**:
  - **`AG-02: Backend & Stripe Integration Engineer`**: Owns `apps/api/src/refunds/**` (Use cases, Stripe idempotency adapter, retry worker, RBAC controllers).
  - **`AG-03: Customer & Admin UI Engineer`**: Owns `apps/web/src/features/refunds/**` (Customer "Solicitar Reembolso" modal with double-click lock + Admin >R$300 approval queue).
- **Wave 3 (`AG-04: Adversarial QA Gatekeeper`)** — Sequential:
  - Owns `apps/api/test/refunds.e2e-spec.ts` and `apps/web/e2e/refunds.spec.ts` (tests double-submit race condition, 7-day boundary `+1s`, R$300.00 vs R$300.01 threshold, and Stripe 503 retry).

The skill **stops at Phase 4** and waits for the founder's approval click/reply before writing a single line of application code.
