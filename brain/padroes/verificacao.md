# Verificação automática

| Ferramenta | Verifica |
|---|---|
| TypeScript strict | tipos |
| ESLint | limites, `any`, nomes genéricos, booleanos, números mágicos |
| Prettier | formatação |
| jscpd | código duplicado |
| knip | arquivos, exportações e dependências sem uso |
| dependency-cruiser | dependências entre camadas |
| Vitest | regras de negócio |

Comando: `corepack pnpm check`. Roda no hook de pre-commit; falha bloqueia o commit.
Cobertura: `corepack pnpm test:coverage`.
Integração contínua: `.github/workflows/ci.yml` (ver `docs/integracao-continua.md`).

Dependem de revisão humana ou do revisor: código comentado, textos mágicos, idioma, glossário e qualidade dos comentários.
