# Site (`@app/web`)

Next.js 16 com React. Usa `@app/core` e `@app/ui`.

## Estado
Existe somente a página inicial, com o nome do produto e o aviso "Em construção". O painel de administração, a landing page e as demais telas ainda não foram criados.

## Comandos
Rodar na raiz do projeto.

| Comando | O que faz |
|---|---|
| `corepack pnpm dev:web` | Abre o site em desenvolvimento |
| `corepack pnpm --filter @app/web build` | Gera a versão de produção |
| `corepack pnpm --filter @app/web start` | Serve a versão de produção já gerada |
| `corepack pnpm --filter @app/web typecheck` | Gera os tipos do Next.js e confere o TypeScript |

## Arquivos
| Caminho | Conteúdo |
|---|---|
| `app/layout.tsx` | Estrutura comum, título, descrição e idioma `pt-BR` |
| `app/page.tsx` | Página inicial |
| `next.config.ts` | Compila os pacotes de `shared/` junto com o site |
| `postcss.config.mjs` | Liga o Tailwind |

## Planejado
- Endereços `/mg/cidade/profissao` e `/profissional/nome` (D35).
- Sessão em cookies (D43).
- GSAP somente aqui, na landing page (D14). Ainda não instalado.
