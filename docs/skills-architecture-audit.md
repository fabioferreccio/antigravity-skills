# Auditoria Arquitetural das Agent Skills

**Data:** 2026-12-12  
**Escopo:** revisão estática das 32 Skills em skills/, incluindo SKILL.md e estrutura auxiliar. Nenhum arquivo da coleção foi alterado e nenhum script ou teste foi executado. As notas avaliam coesão, precisão de ativação, arquitetura, determinismo e riscos observáveis; não certificam comportamento em runtime.

## Sumário executivo

A coleção contém bons padrões de divulgação progressiva, ferramentas determinísticas, gates de segurança e validação adversarial. Os riscos recorrentes são escopo amplo ou sobreposto, descriptions extensas, frontmatter não portátil, caminhos hardcoded e workflows que exigem aprovações ou execução mesmo quando a tarefa não pede isso.

A política local pede descriptions abaixo de 200 caracteres; 25 das 32 ultrapassam esse alvo. Isso não equivale automaticamente a falha na especificação Agent Skills compartilhada, que permite até 1.024 caracteres. A description de image-media-engine, com cerca de 1.251 caracteres, ultrapassa também o limite compartilhado. No Claude Code, description e when_to_use são combinados e truncados em 1.536 caracteres na listagem.

Campos usados pelo registry, como version, author, tags, triggers, scope, tools e security, não pertencem ao conjunto portátil da especificação compartilhada. Claude Code pode ignorar campos desconhecidos; outras superfícies Claude podem rejeitar chaves inesperadas. Use metadata para metadados do registry, compatibility para requisitos de ambiente e allowed-tools quando aplicável. Mantenha extensões específicas de plugin somente onde necessárias e valide o empacotamento por destino.

## Método e compatibilidade

- Auditoria estática: scripts auxiliares não foram executados; promessas de runtime não foram verificadas.
- Os links apontam aos arquivos avaliados. A descrição abaixo identifica as decisões de projeto relevantes.
- A regra local de 200 caracteres é separada dos limites da especificação e dos produtos Claude.
- A especificação compartilhada aceita name, description, license, compatibility, metadata e experimentalmente allowed-tools. Claude Code documenta campos adicionais próprios.

## Fase 1 — Auditoria individual

### Ferramentas locais e tarefas determinísticas

#### apply-structural-patch — 6/10
[SKILL.md](../skills/apply-structural-patch/SKILL.md)
- **Escopo:** aplica edições cirúrgicas por diff unificado; alta coesão.
- **Pontos fortes:** wrappers Python/Node e sinal de sucesso explícito; evita reescrita de arquivos completos.
- **Riscos:** caminhos .agents/skills/... divergem do layout do repositório (skills/); falta limite negativo de ativação.
- **Veredito:** útil, com risco de portabilidade dos caminhos e roteamento.

#### execute-in-sandbox — 5/10
[SKILL.md](../skills/execute-in-sandbox/SKILL.md)
- **Escopo:** executa testes/builds/scripts em Docker; coeso.
- **Pontos fortes:** timeout, execução não interativa e montagem read-only.
- **Riscos:** “secure, isolated” é promessa ampla sem modelo de ameaça e limites claros; Docker não está bem declarado como requisito de compatibilidade; caminho hardcoded.
- **Veredito:** contrato claro, segurança e ambiente precisam de precisão.

#### explore-codebase-ast — 5/10
[SKILL.md](../skills/explore-codebase-ast/SKILL.md)
- **Escopo:** mapeia estruturas de código com AST.
- **Pontos fortes:** delega parsing aos scripts e declara fallback de falha.
- **Riscos:** instalação de dependências sem versões/isolamento e caminhos ligados a .agents/skills/....
- **Veredito:** bom uso de determinismo, setup frágil.

#### query-homelab-state — 5/10
[SKILL.md](../skills/query-homelab-state/SKILL.md)
- **Escopo:** consulta saúde, recursos e logs em Docker/Kubernetes.
- **Pontos fortes:** read-only e limite de 100 linhas nos logs.
- **Riscos:** expressões como “check the logs for” podem ativar demais; fallback não define contexto/namespace nem múltiplos resultados; caminho hardcoded.
- **Veredito:** propósito útil, desambiguação do alvo incompleta.

#### read-file-chunked — 5/10
[SKILL.md](../skills/read-file-chunked/SKILL.md)
- **Escopo:** leitura paginada de arquivos grandes.
- **Pontos fortes:** contrato de intervalo e limite de 300 linhas.
- **Riscos:** não explica quando preferir essa ferramenta à leitura nativa; depende de wrapper e caminho específico.
- **Veredito:** coesa, mas valor depende do host.

#### local-ai-orchestrator — 4/10
[SKILL.md](../skills/local-ai-orchestrator/SKILL.md)
- **Escopo:** empacota cinco utilitários como módulo TypeScript.
- **Pontos fortes:** corpo curto e intenção de reutilizar implementações existentes.
- **Riscos:** paths .agents/skills/...; diretório inclui node_modules e dist, milhares de arquivos auxiliares e risco de divergência build/source. Compatibilidade e JSON Schemas não foram verificados dinamicamente.
- **Veredito:** objetivo claro, pacote e caminhos precisam ser saneados.

### Governança e meta-Skills

#### skill-auditor — 8/10
[SKILL.md](../skills/skill-auditor/SKILL.md)
- **Escopo:** auditoria de Skills, excluindo app code e criação.
- **Pontos fortes:** separa auditoria estática/dinâmica, proíbe métricas inventadas, exige evidência, define severidades e modo FAST/DEEP.
- **Riscos:** description está no limite local de 200; esse limite é uma política do registry, não universal.
- **Veredito:** método forte; distinguir regras locais das portáteis.

#### skill-creator — 8/10
[SKILL.md](../skills/skill-creator/SKILL.md)
- **Escopo:** descobre requisitos, testa adequação, scaffolda e valida Skills.
- **Pontos fortes:** fases, retries limitados, scaffolder determinístico e regra contra sobrescrita sem aprovação.
- **Riscos:** testes/auditoria e atualizações README/CHANGELOG devem respeitar a governança e o escopo do repositório-alvo; limite de 200 deve ser rotulado como local.
- **Veredito:** pipeline maduro, mas regras do registry não são universais.

#### repository-maintainer — 6/10
[SKILL.md](../skills/repository-maintainer/SKILL.md)
- **Escopo:** manutenção e auditoria deste registry.
- **Pontos fortes:** escopo do repositório definido e relatório revisável.
- **Riscos:** ativa para “review/audit/fix/improve”, sobrepondo-se a skill-auditor e skill-creator sem roteamento.
- **Veredito:** capacidade válida; estabelecer precedência e handoff.

#### retrospective-agent — 5/10
[SKILL.md](../skills/retrospective-agent/SKILL.md)
- **Escopo:** extrai aprendizado de sessões/commits/PRs e atualiza padrões.
- **Pontos fortes:** aprendizagem institucional é tarefa reutilizável e tem referências.
- **Riscos:** “update” implica escrita persistente sem deixar claros evidência e gate de aprovação; separar proposta de aplicação.
- **Veredito:** propósito coerente, autoridade de escrita precisa ser definida.

### Descoberta, planejamento e entrega

#### ai-onboarding — 7/10
[SKILL.md](../skills/ai-onboarding/SKILL.md)
- **Escopo:** analisa repositórios e gera configurações para assistentes.
- **Pontos fortes:** preserva configurações existentes, deduplica fonte canônica, valida comandos e oferece templates/referências.
- **Riscos:** corpo com ~359 linhas e descrição com muitas ferramentas/gatilhos; matriz de outputs exige testes de seleção.
- **Veredito:** arquitetura modular forte, superfície ampla.

#### scope-architect — 5/10
[SKILL.md](../skills/scope-architect/SKILL.md)
- **Escopo:** entrevista, fecha requisitos e orquestra planos.
- **Pontos fortes:** reconhecimento silencioso antes de perguntar.
- **Riscos:** sobrepõe-se a spec-driven-development e product-manager; entrevista pergunta-a-pergunta pesa em tarefas simples.
- **Veredito:** protocolo explícito, excesso de overlap e fricção.

#### spec-driven-development — 6/10
[SKILL.md](../skills/spec-driven-development/SKILL.md)
- **Escopo:** especificação até implementação, review, PR e retrospectiva.
- **Pontos fortes:** rastreia tarefas a requisitos e pergunta apenas sobre ambiguidades não resolvidas.
- **Riscos:** cadeia extensa reúne etapas que poderiam ser opcionais; overlap com scope, PR e retrospective Skills; aprovações podem ser desproporcionais.
- **Veredito:** rastreabilidade boa, workflow monolítico.

#### product-manager — 5/10
[SKILL.md](../skills/product-manager/SKILL.md)
- **Escopo:** discovery, priorização e handoff técnico.
- **Pontos fortes:** reconhece viabilidade no repositório e dispõe de frameworks.
- **Riscos:** framework sem dados pode simular rigor; disputa entrevistas/planejamento com scope-architect.
- **Veredito:** instrumentos úteis, evidência mínima e fronteiras faltam.

#### prompt-engineering — 6/10
[SKILL.md](../skills/prompt-engineering/SKILL.md)
- **Escopo:** projeta/audita prompts e arquiteturas multiagentes.
- **Pontos fortes:** contratos de I/O e discovery estruturado.
- **Riscos:** descrição cobre desde prompt pontual a arquitetura de sistemas sem distingui-los.
- **Veredito:** boa técnica, fronteira de ativação genérica.

#### pr-craftsman — 6/10
[SKILL.md](../skills/pr-craftsman/SKILL.md)
- **Escopo:** analisa diff e produz descrição de PR com risco/reversibilidade.
- **Pontos fortes:** sequência diff → blast radius → síntese → verificação.
- **Riscos:** Mermaid e “doors” podem ser custo desnecessário em diffs pequenos; profundidade não se adapta claramente ao tamanho.
- **Veredito:** saída concreta, calibrar esforço ao diff.

### Arquitetura e engenharia de domínio

#### backend-architect — 6/10
[SKILL.md](../skills/backend-architect/SKILL.md)
- **Escopo:** arquitetura backend, especialmente NestJS/Clean Architecture.
- **Pontos fortes:** referências por domínio e guardrail contra vazamento de framework.
- **Riscos:** description enumera muitas tecnologias; pode prescrever arquitetura/testes sem considerar padrões reais do repo ou pedidos de diagnóstico pontual.
- **Veredito:** modular, preferências devem ceder ao contexto.

#### frontend-architect — 6/10
[SKILL.md](../skills/frontend-architect/SKILL.md)
- **Escopo:** componentes, estado, performance, testes e acessibilidade.
- **Pontos fortes:** referências por área e WCAG como âncora.
- **Riscos:** combina paradigmas e preocupações demais; sem reconhecer convenções do app, pode recomendar padrões incompatíveis.
- **Veredito:** ampla cobertura, exigir contexto existente como primeira restrição.

#### clean-architecture — 6/10
[SKILL.md](../skills/clean-architecture/SKILL.md)
- **Escopo:** desenho/refatoração segundo Clean Architecture.
- **Pontos fortes:** arquivo principal enxuto e várias referências focadas.
- **Riscos:** pode ativar para arquitetura geral sem solicitação dessa escola; simulação multiagente depende do host.
- **Veredito:** boa divulgação progressiva, especialização precisa aparecer no gatilho.

#### codebase-design — 6/10
[SKILL.md](../skills/codebase-design/SKILL.md)
- **Escopo:** profundidade de módulos, pass-throughs e vazamento de informação.
- **Pontos fortes:** vocabulário específico e confirmação antes do blueprint.
- **Riscos:** “deep modules” pode virar resposta padrão; critérios observáveis e amostragem precisam ser reprodutíveis.
- **Veredito:** lente teórica distinta, diagnóstico subjetivo.

#### enterprise-architect — 5/10
[SKILL.md](../skills/enterprise-architect/SKILL.md)
- **Escopo:** arquitetura sistêmica, escala, governança e riscos.
- **Pontos fortes:** relatório estruturado por contexto, risco, trade-offs e governança.
- **Riscos:** overlap com staff/backend/clean-architecture; “integridade arquitetural” é vago como gatilho.
- **Veredito:** bom formato consultivo, pouca diferenciação.

#### staff-engineer — 5/10
[SKILL.md](../skills/staff-engineer/SKILL.md)
- **Escopo:** escala organizacional, padrões, duplicação e abstrações.
- **Pontos fortes:** limiares para abstração, estratégia incremental, rollback e verificação de soluções simples.
- **Riscos:** exigir métricas/DORA sem dados pode induzir fabricação; overlap com enterprise architecture e maintainer.
- **Veredito:** bons guardrails, marcar métricas ausentes como desconhecidas.

#### devops-agent — 4/10
[SKILL.md](../skills/devops-agent/SKILL.md)
- **Escopo:** DevOps, IaC, observabilidade e resiliência em geral.
- **Pontos fortes:** ciclo observar/refletir/agir/avaliar é reutilizável.
- **Riscos:** descrição sem gatilhos, inputs ou outputs concretos; pouco distinta de ferramentas infra específicas.
- **Veredito:** identidade operacional insuficiente; estreitar domínio.

#### dba-agent — 6/10
[SKILL.md](../skills/dba-agent/SKILL.md)
- **Escopo:** performance, integridade e segurança de bancos.
- **Pontos fortes:** relatório pede causa, query plan, impacto, trade-offs e rollback.
- **Riscos:** inclui review de migrations, já coberto por migration-reviewer; plano de execução precisa ser fornecido/coletado, não presumido.
- **Veredito:** domínio útil, explicitar evidência e fronteira com migrations.

#### migration-reviewer — 7/10
[SKILL.md](../skills/migration-reviewer/SKILL.md)
- **Escopo:** segurança, performance e rollback de migrations com relatório de stakeholders.
- **Pontos fortes:** limite de perguntas, classificação destrutiva e metadado de compatibilidade.
- **Riscos:** corpo ~296 linhas; “approval report” pode ser confundido com aprovação real.
- **Veredito:** checklist forte; reduzir corpo e clarificar que decisão final pertence à pessoa autorizada.

### Qualidade e segurança

#### bug-hunter — 6/10
[SKILL.md](../skills/bug-hunter/SKILL.md)
- **Escopo:** bugs concretos e auditoria de testes existentes.
- **Pontos fortes:** refutação adversarial e separação dos dois resultados.
- **Riscos:** mistura corretude, segurança, monetário e qualidade dos testes; multi-agent depende do runtime; overlap com quality-gate/code-review.
- **Veredito:** boa defesa contra falso positivo, dois objetivos e overlap precisam de roteamento.

#### code-review — 7/10
[SKILL.md](../skills/code-review/SKILL.md)
- **Escopo:** review de PR, branch ou arquivo; pode postar comentário.
- **Pontos fortes:** detecção de alvo, severidade, dispatch de lentes e etapas de agregação/postagem.
- **Riscos:** descrição ~743 caracteres, agressiva na ativação. Postar comentário é ação externa e requer gate explícito. Sobrepõe-se a bug-hunter/quality-gate/security.
- **Veredito:** workflow rico; afinar gatilhos e isolar postagem atrás de autorização.

#### qa-engineer — 6/10
[SKILL.md](../skills/qa-engineer/SKILL.md)
- **Escopo:** lacunas, cenários e estratégias de testes.
- **Pontos fortes:** leitura do sistema antes de propor testes e etapa de avaliação.
- **Riscos:** destructive/stress/E2E sem limites de dados/ambiente; pode ativar para escrita simples de teste.
- **Veredito:** boa orientação QA, distinguir desenho de execução e definir limites.

#### quality-gate — 4/10
[SKILL.md](../skills/quality-gate/SKILL.md)
- **Escopo:** orquestra review, bug hunting, segurança, QA e infraestrutura para produção.
- **Pontos fortes:** referências por fase, reutilização de índice e checagem adversarial.
- **Riscos:** cria índice, altera gitignore, provisiona infra e executa testes. “Automatically” dá autoridade de mutação ampla; duplica Skills especializadas; corpo ~209 linhas.
- **Veredito:** meta-skill excessiva; ações devem ser opt-in e escopo limitado a pedidos de gate completo.

#### security-engineer — 5/10
[SKILL.md](../skills/security-engineer/SKILL.md)
- **Escopo:** segurança em código, infra, IAM, pipeline, segredos e dependências.
- **Pontos fortes:** ciclo observação/ação/avaliação.
- **Riscos:** amplitude sem mapa de roteamento nem critério de evidência; overlap com pentest, quality-gate e code-review.
- **Veredito:** útil como lente geral, mas estreitar ou torná-la router explícito.

#### web-pentest-agent — 5/10
[SKILL.md](../skills/web-pentest-agent/SKILL.md)
- **Escopo:** avaliação web e relatórios executivo/técnico.
- **Pontos fortes:** autorização obrigatória, escopo registrado, abortar sem autorização, proibição de ações destrutivas, redação de dados e verificação adversarial.
- **Riscos:** corpo ~365 linhas; integra quatro Skills e promete HTML/PDF, aumentando dependências. Instrução estática não comprova autorização ou disponibilidade de ferramenta.
- **Veredito:** bons gates; validar capacidades prometidas e reduzir superfície.

### Mídia

#### image-media-engine — 3/10
[SKILL.md](../skills/image-media-engine/SKILL.md)
- **Escopo:** edição, branding, vetorização, impressão, slides, e-commerce, imóveis e web.
- **Pontos fortes:** há scripts/referências para fluxos específicos e exportação determinística.
- **Riscos:** description ~1.251 caracteres excede a especificação; corpo ~293 linhas; tarefas combinadas têm inputs, ferramentas e gates diferentes. Caso mais claro de scope creep.
- **Veredito:** dividir por workflows independentes; manter router somente se houver necessidade real.

## Fase 2 — Playbook

### Cinco padrões a preservar

1. **Entry point curto e referências condicionais.** clean-architecture, backend-architect e code-review carregam detalhes por fase. A documentação Anthropic recomenda SKILL.md como índice e leitura de referências sob demanda. [Progressive disclosure](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)
2. **Contrato de input, output e parada.** Authorization/scope em web-pentest, perguntas limitadas em migration-reviewer e sinal de sucesso em patch tornam comportamento auditável.
3. **Scripts para tarefas determinísticas.** AST, leitura chunked, patch e PDF devem ser código executável, com dependências, caminhos, erros e validação documentados.
4. **Verificação adversarial de findings.** bug-hunter, code-review, quality-gate e web-pentest verificam/refutam achados; usar critérios claros e limite de custo.
5. **Inspecionar antes de perguntar.** ai-onboarding, spec-driven-development e product-manager evitam perguntas respondíveis pelo repositório.

### Anti-padrões recorrentes

- Descriptions promocionais com “Supreme/Elite” e listas de tecnologias em vez de sinal de roteamento.
- Frontmatter proprietário no nível superior, com risco de rejeição por consumidores portáteis.
- Skills concorrentes sem limites negativos: code-review/bug-hunter/quality-gate/qa/security; scope/spec-driven/product; e várias Skills de arquitetura.
- Mandatos universais de entrevista, agentes simulados, aprovações e testes sem proporcionalidade.
- Caminhos hardcoded .agents/skills/... apesar do layout documentado em skills/.
- Escrita de índices, gitignore, infraestrutura ou comentários externos sem autoridade explícita e gate.
- Promessas de segurança/compatibilidade não validadas em runtime.

### Template mestre

    ---
    name: skill-name
    description: <O que faz e quando usar; termos concretos e limite negativo quando útil.>
    compatibility: <Opcional: runtime, dependências ou ambiente.>
    metadata:
      version: "1.0.0"
      author: "<author>"
    ---

    # Objetivo
    Uma frase sobre o resultado observável.

    # Use quando
    - <Situação concreta>
    - <Pedido ou input reconhecível>

    # Não use quando
    - <Caso adjacente pertencente a outra Skill ou fora do escopo>

    # Procedimento
    1. Inspecione contexto e regras do projeto.
    2. Pergunte somente o que não puder ser descoberto.
    3. Execute em etapas proporcionais ao risco/escopo.
    4. Leia references/<file>.md somente sob <condição>.
    5. Use scripts/<script> para <operação determinística>, quando disponível.

    # Contrato
    - Entrada: <dados/pressupostos necessários>
    - Saída: <resposta/artefato esperado>
    - Pare se: <condição de segurança, autorização ou evidência>

    # Verificação
    - <Como conferir sem inventar resultados>
    - <Como reportar falhas/limitações>

    # Referências
    - Leia <arquivo> somente quando <gatilho>.

Skills simples devem omitir seções desnecessárias. Arquivos auxiliares só devem existir quando reduzem o contexto carregado ou tornam a tarefa determinística.

## Próximos passos recomendados

1. **Definir superfícies-alvo:** Antigravity, Claude Code, claude.ai ou todas. Manter subconjunto portátil de frontmatter e documentar extensões de plugin separadamente.
2. **Resolver política vs especificação:** manter <200 como estilo local se desejado, mas não descrevê-lo como limite universal. Decidir se <200 linhas é gate ou guideline.
3. **Corrigir paths:** substituir pressupostos .agents/skills/... por caminhos relativos à Skill; incluir/excluir conscientemente outputs de build e dependências.
4. **Reduzir overlap:** criar matriz de roteamento para review, bugs, QA, security, planning e architecture; adicionar limites negativos e casos de falso positivo.
5. **Dividir image-media-engine:** separar processamento/vetorização, branding/print e apresentações/media se forem capacidades reutilizáveis independentes.
6. **Restringir execução e escrita:** comentários externos, índices persistentes, configuração, setup de infraestrutura e testes devem ter autorização proporcional ao risco.
7. **Validar Skills representativas:** uma ferramenta simples, um workflow amplo e uma Skill de segurança. Verificar YAML, disparo positivo/negativo, dependências/paths, falhas e outputs.
8. **Priorizar correções:** primeiro compatibilidade e caminhos; depois overlap/autoridade de mutação; por fim reduzir descriptions e corpos longos. Repetir auditoria estática após as mudanças.

## Fontes

- [Agent Skills specification](https://github.com/agentskills/agentskills/blob/main/docs/specification.mdx)
- [Claude Code Skills](https://code.claude.com/docs/en/skills)
- [Anthropic Skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)
