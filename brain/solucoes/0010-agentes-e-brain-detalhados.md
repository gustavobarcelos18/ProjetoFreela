# 0010: agentes e brain detalhados

- Data: 2026-11-26
- Tags: agentes, TDD, revisão, como-e, regras, documentação, modelos
- Status: parcial (fluxo ainda não executado)

## Pedido
Agentes como os de um exemplo enviado em imagens (BA, dev, testes e revisor), adaptados às regras do projeto, e o brain com o mesmo nível de cuidado, para codificar de forma limpa.

## Solução
- Papéis com modos, regras e formato de retorno (D56); atalhos com ferramentas e modelo (D57).
- Instruções por área em tabelas de regras numeradas, com fonte e verificação; `shared` ganhou instruções próprias (D58).
- Padrões `como-e` com esqueleto, passos e armadilhas, só para código que existe.
- Padrão de documentação com o mapa do que atualizar.
- Cobertura de 100% exigida pelo `check` (D59) e conferência do orquestrador depois do dev, para cercar os agentes em Haiku (D57).
- O revisor aprova os testes e o contrato antes do dev (D60).
- Entregue no branch `chore/agentes-e-brain`, criado a partir de `fase-1/validacoes`, porque os padrões citam código que ainda não está na `main`.

Adaptações em relação ao exemplo:
- isolamento de tenant virou acesso por usuário (RLS) e conta suspensa ou excluída;
- a aprovação de visual é do usuário, com o tema de `shared/ui`; modo escuro não foi exigido, por não estar decidido;
- o diff é comparado com a `main`, porque há um commit por passo;
- o orquestrador faz os commits, porque o pre-commit bloqueia testes vermelhos;
- o orquestrador cumpre o papel da skill `entregar` do exemplo;
- o MCP de barra de progresso do exemplo não existe aqui e ficou de fora.

## Arquivos
`brain/`, `.claude/agents/`, `.claude/rules/`, `.codex/agents/`, `AGENTS.md`, `shared/AGENTS.md`, `shared/core/README.md`, `docs/estrutura-ia.md`, `.prettierignore`, `vitest.config.js`, `package.json` e `shared/core/src/app-info.test.ts`.

## Reaproveitado
Estrutura da 0002 e da 0003 (conteúdo em `brain/`, atalhos nas ferramentas) e o formato de índice da 0008. `setup` manteve o papel.

## Reutilizável
Papéis, orquestrador, regras por área e padrões `como-e`. Nada novo no catálogo, que registra só código.

## Verificação
`corepack pnpm check` aprovado; nenhum link relativo quebrado nos `.md`; os caminhos citados que não existem são só os planejados (a API e as telas comuns de `shared` e as migrações); as decisões batem com o índice. Com a meta de 100%, a cobertura falhou antes do teste de `appName` e passou depois. Nenhum agente foi executado, no Claude Code nem no Codex.

## Armadilhas
- `git diff` sem a base não mostra o que já foi commitado: usar `--merge-base main`.
- Trecho de código em `como-e` envelhece: conferir quando o arquivo de referência mudar.
