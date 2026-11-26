# Padrões de código

Status: **em vigor**.

## Duplicação
- Consultar `catalogo.md` e buscar no código antes de criar função, componente, tipo ou tabela.
- Na segunda necessidade do mesmo comportamento, extrair para um local compartilhado.
- Um conceito tem um único tipo e uma única validação, em `shared/core`.

## Code smell: limites
| Item | Máximo |
|---|---|
| Linhas por função em `.ts` | 40 |
| Linhas por função em `.tsx`, com a marcação | 80 |
| Linhas por arquivo | 250 |
| Parâmetros por função (acima disso, usar objeto) | 3 |
| Complexidade ciclomática | 10 |
| Níveis de aninhamento | 3 |

Também proibido: `any`, código comentado, código morto, número ou texto mágico, erro capturado e ignorado.

## Ambiguidade
- Código em inglês; textos da interface e documentação em português.
- Nomes conforme `glossario.md`: um termo por conceito.
- Evitar nomes genéricos como `data`, `info`, `utils`, `handle`, `manager`.
- Booleanos começam com `is`, `has` ou `can`.
- Comentário explica o motivo, não repete o código.

## Testes de ponta a ponta (D19)
- Playwright somente nos fluxos principais: cadastro e login, envio de documento, aprovação pelo admin, busca e contato.
- O que o Vitest consegue testar não vira teste de ponta a ponta.
- Executar por comando, com um navegador (Chromium), sem janela e com relatório resumido.
- Agentes leem apenas as falhas; não navegam pelo site passo a passo nem leem capturas de tela sem necessidade.
- Capturas e rastros somente em caso de falha.
- Durante o trabalho, rodar só o teste do fluxo alterado; o conjunto completo fica para a integração contínua.
- Fora do pre-commit.

## Verificação automática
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
Integração contínua: pendente.

Dependem de revisão humana ou do revisor: código comentado, textos mágicos, idioma, glossário e qualidade dos comentários.
