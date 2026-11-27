# 0014: fundo animado na abertura do demo

- Data: 2026-11-27
- Tags: design, demo, animação, canvas, aurora, cores, início
- Status: substituída por [0015](0015-demo-clean.md) (a animação foi removida)

## Pedido
Exemplos de efeito animado ao fundo, sem imagem. Depois: algo na linha da aurora, mais lento, sem poluir, com cores que encaixem.

## Solução
Quatro exemplos (rede, serras, relevo e aurora) com três cores. Ficou só a aurora: três faixas largas e lentas, desenhadas em um canvas pequeno e ampliado, o que deixa o desenho macio e leve. Para fora da tela e respeita movimento reduzido (F11). Abertura centralizada, sem os cartões à direita. Novas cores: Boreal, Oceano e Violeta. Feito direto, sem os agentes.

## Arquivos
`docs/design/demo-v2.html`, `docs/design/README.md` e brain.

## Reaproveitado
O demo atual, sem criar outro (ver [0013](0013-ajustes-demo-2.md)).

## Reutilizável
Nada entrou no catálogo. A função `drawAurora` não existe mais no demo.

## Verificação
Edge sem janela, em 360 e 1280 px: animação, troca de cor, volta de outra tela, ausência de rolagem lateral e fundo parado com movimento reduzido. Não testado em celular real, Firefox ou Safari, nem o consumo de bateria.

## Armadilhas
- Muitas faixas estreitas e movimento rápido poluem a tela.
- Animação contínua no Edge sem janela trava o teste com tempo virtual: testar em tempo real, pelo protocolo de depuração.
