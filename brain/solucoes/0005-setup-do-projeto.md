# 0005: setup do projeto base

- Data: 2026-11-25
- Tags: setup, monorepo, pnpm, Next.js, Capacitor, lint, hooks, Git
- Status: concluída (integração contínua e Supabase pendentes)

## Pedido
Aprovação da stack e início pelo setup: estrutura, verificações de qualidade e Git.

## Solução
Monorepo pnpm com site Next.js, app React + Capacitor e pacotes `core` e `ui`. Verificações reunidas em `corepack pnpm check`, executado no pre-commit por `.githooks/`.

## Arquivos
Configurações na raiz, `.githooks/`, `frontend/`, `shared/core/`, `shared/ui/`.

## Reaproveitado
Limites de `padroes.md` e camadas de `arquitetura.md`.

## Reutilizável
`appName`, `motionTokens`, `SlideUp`.

## Verificação
`check` e `build` passaram. Violações temporárias foram bloqueadas por ESLint, dependency-cruiser, jscpd, knip e pelo hook, e depois removidas. Não há testes escritos. Telas não foram abertas em navegador nem em celular.

## Armadilhas
- pnpm não está no PATH: usar `corepack pnpm`, inclusive dentro dos scripts.
- TypeScript 7 não é aceito pelo `typescript-eslint`: manter a versão 6.
- `@capacitor/core` está ignorado no knip porque o código ainda não o importa.
- No primeiro commit, marcar `.githooks/pre-commit` como executável (`git update-index --chmod=+x`).
