# 0022: contraste do botão e do avatar

- Data: 2026-11-27
- Tags: design, cores, contraste, acessibilidade, WCAG, tema, demo
- Status: concluída

## Pedido
Escurecer as duas combinações do visual aprovado que ficavam abaixo de 4,5 (WCAG AA), mostrando antes os tons no demo.

## Solução
- Duas opções para cada caso foram mostradas em uma página temporária do demo (D66). O usuário escolheu a A para o botão e a 1 para o avatar (D70).
- Os valores foram trocados no tema e no demo; o exemplo foi retirado, sem entrar em commit.

Feito direto, sem os agentes.

## Arquivos
`shared/ui/src/theme.css`, `docs/design/demo-v2.html`, `docs/design/README.md` e brain.

## Reaproveitado
Tema visual ([0021](0021-tema-visual.md)).

## Reutilizável
Nada novo no catálogo.

## Verificação
Contraste calculado pela fórmula da WCAG: branco sobre `#0068d1`, 5,38; sobre `#75757a`, 4,58. `check` e `build` passando. Sem teste automatizado: não há ferramenta que verifique contraste no projeto.

## Armadilhas
Cor trocada no tema precisa ser trocada também no demo, que tem os próprios valores.
