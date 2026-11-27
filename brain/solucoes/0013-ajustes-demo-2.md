# 0013: ajustes no demo 2

- Data: 2026-11-27
- Tags: design, demo, cantos, cores, início, HTML
- Status: concluída (abertura e cores resolvidas na [0015](0015-demo-clean.md))

## Pedido
Cantos menos arredondados, cores com mais identidade e início menos genérico, no demo atual. Mudança discreta: cantos levemente arredondados, sem o exagero do demo 3. No início o usuário não tinha referências; depois pediu algo mais chamativo e citou uma (ver `docs/design/README.md`).

## Solução
Cantos pelos tokens `--radius`, `--radius-small` e `--radius-tag`. Fotos redondas, molduras de celular e o alternador da demo ficaram como estavam. Para as cores, três opções foram mostradas em uma imagem temporária, fora do projeto. Feito direto, sem os agentes.

## Arquivos
`docs/design/demo-v2.html`, `docs/design/README.md` e brain.

## Reaproveitado
O próprio [demo 2](0011-demo-visual.md), sem criar outra versão.

## Reutilizável
Nada entrou no catálogo: os demos não são código importável.

## Verificação
`format:check` e captura do modo celular no Edge sem janela.

## Armadilhas
Corrigir no demo atual e perguntar antes de escolher cor ou estrutura (D61).
