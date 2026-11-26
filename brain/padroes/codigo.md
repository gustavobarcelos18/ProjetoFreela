# Código

## Duplicação
- Consultar `brain/catalogo.md` e buscar no código antes de criar função, componente, tipo ou tabela.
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
- Nomes conforme `brain/glossario.md`: um termo por conceito.
- Evitar nomes genéricos como `data`, `info`, `utils`, `handle`, `manager`.
- Booleanos começam com `is`, `has` ou `can`.
- Comentário explica o motivo, não repete o código.
