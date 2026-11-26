# ProjetoFreelancer (nome provisório)

Vitrine de profissionais e serviços para Android, iOS e web, com lançamento em Minas Gerais. Profissionais cadastram profissões e serviços; clientes buscam e entram em contato.

## Situação
Projeto base criado, com páginas iniciais no site e no app. As validações do cadastro estão prontas e testadas; ainda não há banco nem login. A primeira funcionalidade é o [cadastro e login](docs/historias/0001-cadastro-e-login.md).

O que falta decidir e fazer: [pendências](brain/pendencias.md).

## Pastas
| Pasta | Conteúdo |
|---|---|
| [backend/](backend/README.md) | Banco, políticas de acesso e funções |
| [frontend/](frontend/README.md) | Site e app |
| [shared/](shared/README.md) | Tipos, validações, componentes e acesso a dados compartilhados |
| [docs/](docs/README.md) | Histórias e documentação do produto |
| [brain/](brain/INDEX.md) | Memória, arquitetura, padrões e decisões |

## Como rodar
Requer Node 24.

| Comando | O que faz |
|---|---|
| `corepack pnpm install` | Instala as dependências e ativa o hook |
| `corepack pnpm dev:web` | Abre o site em desenvolvimento |
| `corepack pnpm dev:mobile` | Abre o app no navegador |
| `corepack pnpm check` | Roda todas as verificações |
| `corepack pnpm test:coverage` | Roda os testes e mede a cobertura |
| `corepack pnpm format` | Formata os arquivos |
| `corepack pnpm build` | Gera as versões de produção |

## Contribuir
- O hook de pre-commit roda o `check`; falha bloqueia o commit.
- Fases, commits e PR: [Git e entrega](brain/padroes/git.md).
- Integração contínua: [GitHub Actions e SonarQube](docs/integracao-continua.md).
- Somente dados fictícios até o jurídico ser resolvido.

Como trabalhar com os agentes: [estrutura de IA](docs/estrutura-ia.md).
