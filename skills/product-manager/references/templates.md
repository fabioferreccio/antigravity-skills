# Document Templates Reference

All templates below are in PT-BR by default (as configured in SKILL.md language rules).

---

## 1-Page Bet Brief ("One Page, One Hour" — Small / Medium Bets)

Use this lean format for Small/Medium bets to avoid *PRD Theater*:

```markdown
# Bet Brief: [Nome da Aposta]

**Meta de Negócio (Impact-First):** [Receita / Retenção / Eficiência que esta aposta move]
**Versão Alvo (SemVer) & Estágio:** `[0.x.0-alpha.1 | 0.x.0-beta.1 | X.Y.0 | X.Y.Z]` — `[Alpha | Beta | Oficial GA]`
**Trade-off Explícito:** [O que estamos escolhendo NÃO fazer ou adiar para entregar isto]

- **Dor & Evidência:** [Problema real + síntese rápida de campo/repo]
- **Premissa Mais Arriscada (RAT):** [O que precisa ser verdade + teste mais barato se ainda não validado]
- **Comportamento & Regras:** [Jornada resumida + `BR-01` + `EC-01` + cenário `Dado/Quando/Então`]
- **Fatia Vertical & Tarefas:** [Escopo mínimo ponta a ponta + tarefas INVEST + Non-Goals]
- **Métrica de Sucesso & Rollback:** [KPI alvo + gatilho de reversão]
```

---

## PRD (Product Requirements Document — Large / One-Way Door Bets)

```markdown
# PRD: [Nome da Iniciativa]

**Autor**: [nome]
**Data**: [data]
**Status**: Rascunho | Em Revisão | Aprovado | Rejeitado
**Versão Alvo (SemVer) & Estágio**: `[0.1.0-alpha.1 | 0.1.0-beta.1 | 1.0.0 | 1.1.0 | 1.1.1]` — `[Alpha | Beta | RC | Oficial GA]`
**Prioridade**: [RICE score] | [WSJF score]

---

## 1. Contexto & Pesquisa de Campo (Discovery)
[Situação atual, dados internos + síntese de pesquisa de campo: 2–3 concorrentes/benchmarks, padrões de UX esperados e armadilhas conhecidas do domínio.]

## 2. Problema
[Dor real do usuário. Evidências: NPS, tickets, churn, analytics, entrevistas.]

## 3. Hipótese
> Se implementarmos [solução], esperamos [resultado mensurável],
> medido por [métrica primária], em [período].

## 4. Comportamento do Produto, Regras & Cenários

### Jornada do Usuário (End-to-End)
1. **Entrada:** [onde e como o usuário começa]
2. **Ação Principal:** [passo a passo do usuário]
3. **Feedback & Estado:** [resposta imediata do produto]
4. **Valor Entregue:** [como o usuário confirma o sucesso]

### Regras de Negócio (`BR-XX`) & Cenários (`Given / When / Then`)
- **BR-01:** [regra explícita e verificável]
- **EC-01 (Borda/Erro):** [comportamento esperado em falha, vazio ou limite]
- **Cenário (Happy Path):** Dado [contexto], quando [ação], então [resultado observável].
- **Cenário (Erro/Recuperação):** Dado [condição de erro], quando [ação], então [mensagem clara + recuperação].

## 5. Fatias de Valor (Vertical Slicing), Escopo & SemVer

| Fatia | Valor Entregue ao Cliente | Versão SemVer | Estágio | Escopo Principal & Tarefas |
|---|---|---|---|---|
| **Fatia 1** | [valor ponta a ponta] | `0.1.0-alpha.1` | Alpha | [T-01, T-02] |
| **Fatia 2** | [polimento + bordas] | `0.1.0-beta.1` | Beta | [T-03, T-04] |
| **Fatia 3** | [lançamento estável] | `1.0.0` | Oficial GA | [T-05 + monitoramento/docs] |

### Explicitamente Excluído (Non-Goals)
- Item fora do escopo 1
- Item fora do escopo 2

### Fog-of-War (Decisões em Aberto — *Not yet specified*)
- [Decisão em aberto que precisa ser resolvida antes do dev]

## 5. Métricas de Sucesso

| Métrica | Baseline | Meta | Prazo |
|---------|----------|------|-------|
| [KPI 1] | [atual]  | [meta] | [quando] |
| [KPI 2] | [atual]  | [meta] | [quando] |

## 6. Experiência do Usuário
[Fluxo do usuário. User stories principais.]

## 7. Requisitos Técnicos
[APIs, integrações, dependências de infra.]

## 8. Riscos

| Risco | Probabilidade | Impacto | Mitigação |
|-------|---------------|---------|-----------|
| [risco 1] | Alta/Média/Baixa | Alto/Médio/Baixo | [ação] |

## 9. Plano de Rollback
[O que fazer se a métrica de sucesso não for atingida.]

## 10. Cronograma

| Fase | Início | Fim | Responsável |
|------|--------|-----|-------------|
| Discovery | [data] | [data] | [nome] |
| Desenvolvimento | [data] | [data] | [nome] |
| QA | [data] | [data] | [nome] |
| Lançamento | [data] | [data] | [nome] |

## 11. Custo de Manutenção
[Estimativa de esforço contínuo pós-lançamento: monitoramento, suporte, evolução.]

## 12. Dependências
[Equipes, serviços, dados, aprovações necessárias.]
```

---

## User Story

```markdown
### US-[ID]: [Título]

**Como** [persona],
**Quero** [ação/funcionalidade],
**Para** [benefício/valor].

**Critérios de Aceite:**
- [ ] [critério verificável 1]
- [ ] [critério verificável 2]
- [ ] [critério verificável 3]

**Cenários de Borda:**
- [cenário atípico 1]: [comportamento esperado]
- [cenário atípico 2]: [comportamento esperado]

**Métricas**: [KPI que esta story impacta]
**Esforço**: [P/M/G ou story points]
**Dependências**: [outras stories, APIs, dados]
```

---

## ADR (Architecture Decision Record)

```markdown
# ADR-[ID]: [Título da Decisão]

**Data**: [data]
**Status**: Proposto | Aceito | Rejeitado | Substituído por ADR-[XX]

## Contexto
[Que situação motivou esta decisão?]

## Decisão
[O que foi decidido e por quê.]

## Alternativas Consideradas

| Alternativa | Prós | Contras | Custo |
|-------------|------|---------|-------|
| [opção A] | [vantagens] | [desvantagens] | [esforço] |
| [opção B] | [vantagens] | [desvantagens] | [esforço] |

## Consequências
- **Positivas**: [benefícios esperados]
- **Negativas**: [trade-offs aceitos]
- **Riscos**: [o que pode dar errado]

## Métricas de Validação
[Como saberemos se a decisão foi correta.]
```

---

## Epic Breakdown

```markdown
# Épico: [Nome]

## Visão Geral
[Objetivo do épico em 2-3 frases.]

## Slices (MVP → Completo)

### Slice 1: [nome] — MVP
- US-001: [título]
- US-002: [título]
**Valor entregue**: [o que o usuário já consegue fazer]

### Slice 2: [nome] — Melhoria
- US-003: [título]
- US-004: [título]
**Valor entregue**: [incremento de valor]

### Slice 3: [nome] — Polimento
- US-005: [título]
**Valor entregue**: [refinamento final]

## Mapa de Dependências
[Quais slices dependem de quais. Pode ser texto ou diagrama.]

## Matriz de Risco por Slice

| Slice | Risco Técnico | Risco de Negócio | Esforço |
|-------|---------------|-------------------|---------|
| 1 | Baixo | Baixo | 2 sprints |
| 2 | Médio | Baixo | 1 sprint |
| 3 | Baixo | Baixo | 1 sprint |
```

---

## A/B Experiment Spec

```markdown
# Experimento: [Nome]

## Hipótese
> Se [mudança], então [resultado], medido por [métrica].

## Variantes
- **Controle (A)**: [experiência atual]
- **Tratamento (B)**: [mudança proposta]

## Métricas

| Tipo | Métrica | Mudança Mínima Detectável |
|------|---------|---------------------------|
| Primária | [métrica] | [X%] |
| Guardrail | [métrica] | [não deve cair mais que Y%] |

## Segmentação
[Quem participa: % de tráfego, cohort, região.]

## Duração
[Tempo mínimo para significância estatística.]

## Critério de Sucesso
[Quando declaramos vencedor.]

## Plano de Rollback
[O que acontece se guardrail metrics forem violadas.]
```

---

## Backlog Prioritization Table

```markdown
# Priorização de Backlog — [Sprint/Trimestre]

| # | Item | RICE | WSJF | Kano | Recomendação |
|---|------|------|------|------|-------------|
| 1 | [item] | [score] | [score] | [categoria] | ✅ Go |
| 2 | [item] | [score] | [score] | [categoria] | ✅ Go |
| 3 | [item] | [score] | [score] | [categoria] | 🔍 Investigar |
| 4 | [item] | [score] | [score] | [categoria] | ❌ No-Go |

## Justificativas
- **Item 1**: [por que é prioridade]
- **Item 4**: [por que foi rejeitado]
```
