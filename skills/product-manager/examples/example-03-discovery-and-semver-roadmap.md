# Example 03: Field Discovery, Product Thinking, Vertical Slicing & SemVer Roadmap

## Input

> "Quero lançar um sistema de notificações de vencimento de faturas no nosso SaaS B2B para reduzir inadimplência. Me ajude a fazer o discovery, desenhar como o produto deve funcionar e planejar entregas curtas com SemVer."

---

## Expected Output (Summary)

### 1. Contexto, Pesquisa de Campo & Realidade do Repositório
- **Pesquisa de Campo (Benchmarks):** SaaS B2B líderes (Stripe Billing, Chargebee, Asaas) combinam lembrete pré-vencimento (D-3), aviso no dia (D0) e régua pós-vencimento (D+3/D+7) com link direto de pagamento (*1-click pay*) e opção de silenciar/reagendar. Principal armadilha: disparar e-mails duplicados após pagamento compensado (gera atrito e tickets).
- **Realidade do Repositório:** Módulo `billing/` já possui webhook `invoice.paid` e serviço `mailer/` ativo (`not provided` para WhatsApp/SMS).

### 2. Problema & Hipótese
- **Problema:** 18% das faturas atrasam > 5 dias por esquecimento operacional do financeiro do cliente, não por falta de caixa.
- **Hipótese:** Se enviarmos lembretes automáticos (D-3 e D0) com link direto da fatura e supressão imediata após `invoice.paid`, reduziremos atrasos > 5 dias em 30% em 60 dias.

### 3. Comportamento do Produto, Regras & Cenários
- **Jornada:** Fatura emitida → Agendamento automático (D-3, D0) → Cliente recebe e-mail com valor, vencimento e botão "Pagar agora" → Ao pagar, webhook cancela lembretes futuros.
- **Regras de Negócio:**
  - `BR-01`: Nunca enviar lembrete se o status da fatura for `paid`, `void` ou `cancelled`.
  - `BR-02`: Idempotência — no máximo 1 envio por marco (`D-3`, `D0`) por fatura.
- **Cenários (`Given / When / Then`):**
  - *Happy Path:* Dado uma fatura `open` com vencimento em 3 dias, quando o job diário rodar às 09h BRT, então o cliente recebe 1 e-mail com link válido de pagamento e o log registra `D-3 sent`.
  - *Edge Case (`EC-01`):* Dado uma fatura paga 5 minutos antes do job, quando o job rodar, então nenhum e-mail é enviado e o agendamento é marcado como `skipped_paid`.

### 4. Fatias de Valor (Vertical Slicing) & Versionamento SemVer

| Fatia | Valor Entregue ao Cliente | Versão SemVer | Estágio | Escopo & Tarefas |
|---|---|---|---|---|
| **Fatia 1** | Lembrete D0 por e-mail com supressão pós-pagamento para validação interna | `0.1.0-alpha.1` | Alpha | `T-01` Job D0 + `BR-01/BR-02`; `T-02` Template e-mail + link pagamento |
| **Fatia 2** | Régua D-3 + D0 + painel de logs para 20 clientes piloto | `0.1.0-beta.1` | Beta | `T-03` Marco D-3; `T-04` Tela de histórico de envios + retry em falha |
| **Fatia 3** | Lançamento oficial estável para 100% da base com alertas e rollback | `1.0.0` | Oficial GA | `T-05` Monitoramento/guardrails, docs de suporte, feature flag 100% |
| **Fatia 4** | Nova funcionalidade retrocompatível: configuração de dias pelo cliente | `1.1.0` | Oficial GA | `T-06` UI de preferências de régua por conta |
| **Hotfix** | Correção de fuso horário em e-mails enviados fora do horário comercial | `1.1.1` | Oficial GA | `T-07` Fix timezone BRT (sem quebra de contrato, sem feature nova) |
