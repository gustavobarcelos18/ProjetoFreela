# Estrutura de trabalho com IA

O conteúdo é escrito uma vez, em `AGENTS.md` e `brain/`. Os demais arquivos são atalhos.

| Conteúdo | Fonte única | Atalho do Claude Code | Atalho do Codex |
|---|---|---|---|
| Regras gerais | `AGENTS.md` | `CLAUDE.md` | lê a fonte direto |
| Papéis | `brain/papeis/` | `.claude/agents/` | `.codex/agents/` |
| Orquestrador | `brain/papeis/orquestrador.md` | `.claude/skills/` | `.agents/skills/` |
| Instruções por área | `brain/instrucoes/` | `.claude/rules/` | `AGENTS.md` de cada pasta |
| Padrões a copiar | `brain/como-e/` | lê a fonte direto | lê a fonte direto |

## Uso
- Pedido médio ou grande: `/orquestrador` no Claude Code ou `$orquestrador` no Codex.
- Pedido pequeno: pedir direto. Cada agente relê o contexto e gasta mais tokens.
- Para mudar um comportamento, editar a fonte única, não o atalho.

## Fluxo completo
BA (prontidão) → aprovação do usuário → testes (vermelho) → revisor (testes) → dev → testes (cobertura) → revisor (entrega) → BA (validação) → registro, commit e PR.

| Agente | Modelo no Claude Code | Pode editar |
|---|---|---|
| `ba` | Sonnet | só `docs/historias/` |
| `testes` | Haiku | só testes |
| `dev` | Haiku | código, sem testes |
| `revisor` | Opus | nada |
| `setup` | Sonnet | ambiente |

Os limites de "Pode editar" são instruções. O que o atalho impõe é a lista de ferramentas: `ba` não tem terminal e `revisor` não tem ferramenta de edição. No Codex, os modelos não foram fixados.

## Estado
- [x] Papéis e instruções
- [ ] Teste dos agentes no Claude Code e no Codex
- [x] Verificações automáticas (`brain/padroes.md`)
- [x] Hook de pre-commit
- [ ] Integração contínua (workflow criado, ainda sem execução)
- [x] Repositório Git local com commits
- [x] Código enviado ao GitHub
