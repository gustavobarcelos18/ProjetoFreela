# 0003: Codex e verificação por profissão

- Data: 2026-11-25
- Tags: Codex, AGENTS.md, verificação, documentos, profissão
- Status: concluída (documentação)

## Pedido
Trabalhar com Claude Code e Codex; site primeiro; verificação obrigatória para todos, adaptada à profissão.

## Solução
Regras movidas para `AGENTS.md`, importado por `CLAUDE.md`. Atalhos do Codex em `.codex/agents/`, `.agents/skills/` e `AGENTS.md` por pasta. Atalhos do Copilot removidos. Verificação modelada como lista de documentos por profissão, em `projeto.md`.

## Arquivos
`AGENTS.md`, `CLAUDE.md`, `.codex/`, `.agents/`, `docs/estrutura-ia.md`, `brain/`.

## Reaproveitado
Papéis e instruções de 0002, sem reescrever o conteúdo.

## Reutilizável
Modelo de exigência de documento por profissão (ainda sem código).

## Verificação
Arquivos TOML interpretados sem erro. Agentes ainda não executados no Codex.

## Armadilhas
Nomes de profissão não podem ficar fixos no código: a exigência vem do banco.
