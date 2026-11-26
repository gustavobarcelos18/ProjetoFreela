# Arquitetura

Status: **confirmada** (D07, D10, D14, D15, D32 a D38). Projeto base criado (0005).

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
| Validação | Zod | não |
| Estilos | Tailwind | não |
| Formulários | React Hook Form | não |
| Dados no frontend | TanStack Query | não |
| Animação de interface | Motion (`motion/react`) | sim |
| Animação de rolagem na landing page | GSAP com ScrollTrigger | não |
| Testes de regras | Vitest | sim, sem testes ainda |
| Testes de política no banco | ferramenta a escolher | não |
| Testes de ponta a ponta | Playwright | não |
| Integração contínua | GitHub Actions e SonarQube Cloud | workflow criado, ainda sem execução |
| Monorepo | pnpm via corepack, Node 24 | sim |

TypeScript fica na versão 6 porque o `typescript-eslint` ainda não aceita a 7.
Dependência só é instalada quando houver código que a use.

## Pastas
```
backend/         banco, políticas de acesso e funções (sem código)
frontend/
  web/           Next.js: landing page, páginas públicas e admin
  mobile/        React + Capacitor: aplicativo
shared/
  core/          tipos e validações
  ui/            componentes e animações usados por site e app
  api/           acesso ao Supabase (sem código)
  features/      telas e fluxos comuns ao site e ao app (a criar)
docs/            histórias e documentação do produto
brain/           memória do projeto
```

## Dependências permitidas
- `frontend/*` pode usar `shared/features`, `shared/ui`, `shared/api` e `shared/core`.
- `shared/features` pode usar `shared/ui`, `shared/api` e `shared/core`.
- `shared/ui` e `shared/api` podem usar `shared/core`.
- `backend` pode usar `shared/core`.
- `shared/core` não depende de React, Supabase, frontend nem backend.
- `shared/ui` não depende do Next.js nem do Supabase.
- `shared/features` não depende do Next.js nem de um app; cada app fornece a navegação.
- Um app não importa de outro app.
- Telas não acessam o Supabase diretamente; passam por `shared/api`.
- GSAP somente em `frontend/web`.

Verificadas por `.dependency-cruiser.cjs`. As regras de `shared/features` entram junto com o pacote.

## Onde ficam as regras (D32)
- Acesso e visibilidade: no banco, por políticas e funções. O banco é a autoridade.
- Formato dos dados: esquemas em `shared/core`, usados na tela e nas funções de servidor, e restrições equivalentes no banco (D45).
- Integrações externas: funções de servidor do Supabase.
- Regras de acesso e visibilidade não são reescritas em TypeScript; somente as de formato existem nos dois lugares (D45).
- O site não cria um backend próprio no Next.js que o app não consiga usar.

## Endereços do site (D35)
- `/mg/cidade/profissao`
- `/profissional/nome`

## Ambientes (D36)
Local, homologação e produção.

## App (Capacitor)
- Gera arquivos estáticos: sem recursos de servidor do Next.js.
- `appId` em `capacitor.config.ts` é provisório; definir antes de adicionar as plataformas.
- Compilar para iOS exige macOS com Xcode, em um Mac ou serviço na nuvem.
- Risco de recusa pela regra 4.2 da Apple: o app precisa se comportar como app.

## Segurança
- Row Level Security em todas as tabelas.
- Documentos em armazenamento privado, acessíveis só ao dono e ao administrador.
- CPF visível somente ao dono e ao administrador, e único entre as contas.
- Após a verificação, apagar a imagem do documento e manter o resultado (confirmar com o jurídico).
- Chaves administrativas nunca vão para o app nem para o navegador.
- Validar entrada no servidor, não só na tela (D45).
- Papel de administrador em tabela própria, alterado só no servidor, com segundo fator (D41).
- Sessão do site em cookies (D43).
- Contas podem ser apagadas ou anonimizadas (D42).

## Entidades iniciais
Usuário, perfil profissional, categoria, profissão, serviço, cidade, área de atendimento, tipo de documento, exigência de documento, documento enviado, verificação, contato, avaliação, selo.
