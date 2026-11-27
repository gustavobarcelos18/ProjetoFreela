# 0015: demo em estilo clean, sem animação

- Data: 2026-11-27
- Tags: design, demo, clean, Apple, cores, fontes, sem animação, HTML
- Status: concluída (visual aprovado, D62)

## Pedido
Remover a animação e deixar o visual clean, no estilo Apple.

## Solução
Mesmo demo, com o estilo refeito: fundo branco alternando com cinza claro, texto quase preto, um único azul nas ações, cabeçalho claro e translúcido, títulos centralizados, mais espaço entre seções e ícones finos. Saíram a aurora, o efeito do mouse, o degradê do título, as cores por profissional e o movimento ao passar o cursor. Fonte do sistema nos aparelhos Apple e Inter nos demais, porque a fonte da Apple não é distribuída para a web. Cantos mantidos discretos, pelo pedido anterior (ver [0013](0013-ajustes-demo-2.md)); o usuário confirmou, preferindo isso a botões em pílula. Feito direto, sem os agentes.

## Arquivos
`docs/design/demo-v2.html`, `docs/design/README.md`, `docs/design/fotos/README.md` e brain.

## Reaproveitado
O demo atual: textos, dados fictícios e estrutura das telas.

## Reutilizável
Nada entrou no catálogo. Os tokens do início do arquivo são a referência para o tema de `shared/ui`.

## Verificação
Edge sem janela, em 360 e 1280 px, no início, na busca e no perfil: sem erro de script, sem rolagem lateral, sem canvas, ícones carregados e janela de entrada abrindo. Não testado em celular real, Firefox ou Safari, nem a visão "Celular" do alternador.

## Armadilhas
- O arquivo tinha efeito do mouse não registrado na [0014](0014-fundo-animado.md), e o README citava botões de cor que não existiam: conferir o código antes de confiar no registro.
