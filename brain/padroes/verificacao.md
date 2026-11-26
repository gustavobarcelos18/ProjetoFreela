# Verificação automática

| Ferramenta | Verifica |
|---|---|
| TypeScript strict | tipos |
| ESLint | limites, `any`, nomes genéricos, booleanos, números mágicos |
| Prettier | formatação |
| jscpd | código duplicado |
| knip | arquivos, exportações e dependências sem uso |
| dependency-cruiser | dependências entre camadas |
| Vitest | regras de negócio, com cobertura de 100% (D59) |

## Comandos
Rodar na raiz.

| Para | Comando |
|---|---|
| Todas as verificações (roda no pre-commit; falha bloqueia o commit) | `corepack pnpm check` |
| Testes | `corepack pnpm test` |
| Cobertura | `corepack pnpm test:coverage` |
| Tipos | `corepack pnpm typecheck` |
| Lint | `corepack pnpm lint` |
| Formatar | `corepack pnpm format` |
| Duplicação | `corepack pnpm duplication` |
| Sem uso | `corepack pnpm unused` |
| Camadas | `corepack pnpm layers` |
| Build | `corepack pnpm build` |

Integração contínua: `.github/workflows/ci.yml` (ver `docs/integracao-continua.md`).

Dependem de revisão humana ou do revisor: código comentado, textos mágicos, idioma, glossário e qualidade dos comentários.
