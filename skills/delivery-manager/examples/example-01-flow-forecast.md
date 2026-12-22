# Example 01: Flow Bottleneck Diagnosis & Probabilistic Forecast

## Input
> "Nosso time tem 6 devs, 18 tarefas em andamento ao mesmo tempo, e o diretor quer uma data exata para entregar mais 15 tarefas do projeto. O que fazemos?"

## Expected Output (Summary)
- **Diagnóstico de Fluxo (Vacanti / Kanban):** WIP de 18 itens para 6 devs (3x por pessoa) indica alto *context switching* e filas ocultas.
- **Ação Imediata:** Limitar WIP (ex.: max 1 item por dev + fila explícita de Code Review), priorizar itens mais antigos (*Work Item Age*) para fechar antes de iniciar novos.
- **Previsibilidade (Forecast):** Recusar data determinística sem histórico; solicitar Throughput semanal das últimas 4–6 semanas (marcando como `not provided` até receber) para projetar intervalo probabilístico (85% de confiança).
- **Alerta Lei de Brooks:** Se o diretor sugerir adicionar mais devs ao projeto atrasado, alertar sobre custo de comunicação e recomendar corte de escopo ou desacoplamento.
