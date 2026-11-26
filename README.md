# ProjetoFreelancer (nome provisório)

Vitrine de profissionais e serviços para Android, iOS e web, com lançamento em Minas Gerais.

| Pasta | Conteúdo |
|---|---|
| `backend/` | Banco, políticas de acesso e funções |
| `frontend/` | App e site |
| `shared/` | Regras e acesso a dados compartilhados |
| `docs/` | Histórias e documentação do produto |
| `brain/` | Memória, arquitetura, padrões e decisões |

## Como rodar
Requer Node 24.

| Comando | O que faz |
|---|---|
| `corepack pnpm install` | Instala as dependências e ativa o hook |
| `corepack pnpm dev:web` | Abre o site em desenvolvimento |
| `corepack pnpm dev:mobile` | Abre o app no navegador |
| `corepack pnpm check` | Roda todas as verificações |
| `corepack pnpm build` | Gera as versões de produção |

Como trabalhar com os agentes: `docs/estrutura-ia.md`.
