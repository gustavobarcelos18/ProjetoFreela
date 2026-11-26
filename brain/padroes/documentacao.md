# Documentação do brain (D58)

O brain precisa merecer confiança: quem codifica copia o que está nele.

## Como escrever
- Um fato em um só lugar; os demais apontam para ele.
- Frases curtas e verificáveis, com os nomes do [glossário](../glossario.md).
- Índice curto; documento longo vira índice e partes (D50).
- Regra tem fonte e quem a verifica. O que uma ferramenta consegue verificar vai para a ferramenta.
- Marcar o que não está confirmado: **proposta** ou **em discussão**.
- Caminho citado existe no código; o que ainda não existe é dito "a criar".
- Não gravar números que mudam sozinhos, como a quantidade de testes.
- Decisão não é apagada: é marcada como substituída.
- Sem senhas, chaves ou dados pessoais reais.

## Mapa de atualização
| Quando mudar | Atualizar |
|---|---|
| Item reutilizável no código | [catálogo](../catalogo.md) e README do pacote |
| Arquivo usado como referência | o [como-e](../como-e.md) correspondente (com aprovação) |
| Decisão | arquivo do tema e índice [decisoes.md](../decisoes.md) |
| Termo novo | [glossário](../glossario.md), antes do código |
| Dependência instalada | [stack](../arquitetura/stack.md) |
| Pasta ou dependência entre camadas | [camadas](../arquitetura/camadas.md) e `.dependency-cruiser.cjs` |
| Comando | [verificação](verificacao.md) e README da raiz |
| Regra de área | `brain/instrucoes/` |
| Pergunta aberta ou resolvida | [pendências](../pendencias.md) |
| Pedido concluído | `brain/solucoes/` e [índice](../INDEX.md) |

## Conferir
O Prettier ignora `.md`: conferir links e tabelas antes do commit.
