# Estrutura de trabalho com IA

O conteúdo é escrito uma vez, em `AGENTS.md` e `brain/`. Os demais arquivos são atalhos.

| Conteúdo | Fonte única | Atalho do Claude Code | Atalho do Codex |
|---|---|---|---|
| Regras gerais | `AGENTS.md` | `CLAUDE.md` | lê a fonte direto |
| Papéis | `brain/papeis/` | `.claude/agents/` | `.codex/agents/` |
| Orquestrador | `brain/papeis/orquestrador.md` | `.claude/skills/` | `.agents/skills/` |
| Backend e frontend | `brain/instrucoes/` | `.claude/rules/` | `AGENTS.md` de cada pasta |

## Uso
- Pedido médio ou grande: `/orquestrador` no Claude Code ou `$orquestrador` no Codex.
- Pedido pequeno: pedir direto. Cada agente relê o contexto e gasta mais tokens.
- Para mudar um comportamento, editar a fonte única, não o atalho.

## Estado
- [x] Papéis e instruções
- [ ] Teste dos agentes no Claude Code e no Codex
- [x] Verificações automáticas (`brain/padroes.md`)
- [x] Hook de pre-commit
- [ ] Integração contínua (workflow criado, ainda sem execução)
- [x] Repositório Git local com commits
- [ ] Código enviado ao GitHub
