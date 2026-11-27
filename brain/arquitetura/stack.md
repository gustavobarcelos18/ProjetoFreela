# Stack e ambientes

## Ordem
1. Site
2. App Android e iOS

## Stack
| Parte | Escolha | Instalado |
|---|---|---|
| Linguagem | TypeScript 6, modo strict | sim |
| Site público e painel admin | Next.js 16 | sim |
| App Android e iOS | Capacitor 8 + React + Vite | sim, sem as plataformas nativas |
| Banco, login, arquivos | Supabase (PostgreSQL), região São Paulo | não |
| Validação | Zod | sim |
| Estilos | Tailwind 4, com o tema em `shared/ui` | sim |
| Fonte | Inter, embutida (`@fontsource-variable/inter`); nos aparelhos Apple, a do sistema | sim |
| Formulários | React Hook Form | não |
| Dados no frontend | TanStack Query | não |
| Animação de interface | Motion (`motion/react`) | sim |
| Animação de rolagem na landing page | GSAP com ScrollTrigger | não |
| Testes de regras | Vitest | sim, com cobertura |
| Testes de política no banco | ferramenta a escolher | não |
| Testes de ponta a ponta | Playwright | não |
| Integração contínua | GitHub Actions e SonarQube Cloud | workflow criado; SonarQube a configurar |
| Monorepo | pnpm via corepack, Node 24 | sim |

TypeScript fica na versão 6 porque o `typescript-eslint` ainda não aceita a 7.
Dependência só é instalada quando houver código que a use.

## Ambientes (D36)
Local, homologação e produção.
