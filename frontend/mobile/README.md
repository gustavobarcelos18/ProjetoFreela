# Aplicativo (`@app/mobile`)

React e Vite, para empacotar com Capacitor 8. Usa `@app/core` e `@app/ui`.

## Estado
Existe somente a tela inicial, com o aviso de construção. As plataformas Android e iOS ainda não foram adicionadas: o app roda apenas no navegador.

## Comandos
Rodar na raiz do projeto.

| Comando | O que faz |
|---|---|
| `corepack pnpm dev:mobile` | Abre o app no navegador |
| `corepack pnpm --filter @app/mobile build` | Gera os arquivos estáticos em `dist/` |
| `corepack pnpm --filter @app/mobile typecheck` | Confere o TypeScript |

## Arquivos
| Caminho | Conteúdo |
|---|---|
| `index.html` | Página que carrega o app |
| `src/main.tsx` | Ponto de entrada |
| `src/app.tsx` | Tela inicial |
| `capacitor.config.ts` | Identificador (provisório), nome e pasta gerada |
| `vite.config.ts` | Configuração do Vite |

## Antes de gerar para as lojas
Ver os [cuidados do app](../../brain/arquitetura/app.md) e "Antes do app" nas [pendências](../../brain/pendencias.md).
