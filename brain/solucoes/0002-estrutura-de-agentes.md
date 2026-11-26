# 0002: estrutura de agentes e pastas

- Data: 2026-11-25
- Tags: agentes, instruções, estrutura, Copilot, Claude Code
- Status: parcial; atalhos do Copilot substituídos em 0003

## Pedido
Estrutura como a de um exemplo enviado em imagem: agentes, instruções por área, backend, frontend e docs.

## Solução
Conteúdo único em `brain/`, com atalhos em `.github/` (Copilot) e `.claude/` (Claude Code). No Claude Code o orquestrador é uma skill.

## Arquivos
`.github/`, `.claude/`, `.vscode/`, `brain/papeis/`, `brain/instrucoes/`, `backend/`, `frontend/`, `shared/`, `docs/`, `README.md`.

## Reaproveitado
Fluxo de registro de `CLAUDE.md` (0001).

## Reutilizável
Os papéis e o orquestrador.

## Verificação
Arquivos conferidos. Agentes ainda não executados no Copilot nem no Claude Code.

## Armadilhas
Editar um atalho em vez da fonte única gera divergência.
