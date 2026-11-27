# Decisões: processo

| ID | Data | Decisão | Motivo | Status |
|---|---|---|---|---|
| D08 | 2026-11-25 | Brain com registro de pedidos e soluções | Reaproveitar e economizar tokens | Confirmada |
| D09 | 2026-11-25 | Agentes e instruções por área, com atalhos para Copilot e Claude Code | Exemplo enviado pelo usuário; conteúdo sem duplicação | Substituída por D11 |
| D11 | 2026-11-25 | Ferramentas: Claude Code e Codex; regras em `AGENTS.md`; Copilot removido | Ferramentas do usuário | Confirmada |
| D19 | 2026-11-26 | Playwright nos testes dos fluxos principais, economizando tokens | Escolha do usuário, com ressalva | Substituída por D51 |
| D25 | 2026-11-26 | Glossário em vigor | Um nome por conceito | Confirmada |
| D37 | 2026-11-26 | Repositório privado no GitHub, com Actions rodando `check` e migrações | Integração contínua | Confirmada (repositório privado criado) |
| D38 | 2026-11-26 | Testes: Vitest nas regras, testes de política no banco e Playwright | Cobrir regra e acesso indevido | Confirmada |
| D47 | 2026-11-26 | Trabalho em fases, um commit por passo e PR ao fim de cada fase; GitHub Actions com verificações e SonarQube desde o início; complementa a D37 | Pedido do usuário | Confirmada |
| D50 | 2026-11-26 | Documentos longos do brain divididos em partes por tema; o arquivo original vira índice | Pedido do usuário | Confirmada |
| D51 | 2026-11-26 | Playwright roda sempre que necessário, sem as restrições de economia de tokens; substitui a D19 | Pedido do usuário | Confirmada (regras em `brain/padroes/testes.md`) |
| D52 | 2026-11-26 | Todo bug corrigido que pode voltar ganha um teste automatizado | Pedido do usuário | Confirmada (regras em `brain/padroes/testes.md`) |
| D56 | 2026-11-26 | Fluxo dos agentes: BA avalia a prontidão e valida a entrega; testes escritos antes do código; revisor separa bloqueante de sugestão | Modelo enviado pelo usuário em imagens, adaptado ao projeto | Confirmada (regras em `brain/papeis/`) |
| D57 | 2026-11-26 | Modelos no Claude Code: BA e setup em Sonnet, dev e testes em Haiku, revisor em Opus | Escolha do usuário: o Haiku fica cercado pelo planejamento em Sonnet, pela revisão em Opus e pelas verificações automáticas | Confirmada |
| D58 | 2026-11-26 | O brain tem o mesmo cuidado dos agentes: regras numeradas por área, com fonte e verificação; padrões em `brain/como-e/`; padrão de documentação | Pedido do usuário, para codificar de forma limpa | Confirmada (a classificação das regras [B] pode ser ajustada) |
| D59 | 2026-11-26 | Meta de cobertura máxima: 100% de linhas, ramos, funções e instruções, exigida pelo `check` | Pedido do usuário | Confirmada (regras em `brain/padroes/testes.md`) |
| D60 | 2026-11-26 | O revisor aprova os testes e o contrato antes do dev, além de revisar a entrega; complementa a D56 | Um teste mal interpretado viraria código errado | Confirmada (regras em `brain/papeis/`) |
| D61 | 2026-11-27 | Toda dúvida é perguntada ao usuário, para alinhar as expectativas | Pedido do usuário | Confirmada (regra em `AGENTS.md`) |
| D66 | 2026-11-27 | Exemplos visuais para escolha são mostrados no demo | Pedido do usuário | Confirmada (regra em `AGENTS.md`) |
