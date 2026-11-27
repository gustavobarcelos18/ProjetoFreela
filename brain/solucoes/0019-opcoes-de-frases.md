# 0019: busca em linhas e escolha das frases

- Data: 2026-11-27
- Tags: design, demo, início, abertura, frases, textos, lugares, busca, HTML
- Status: parcial (painel retirado sem escolha, em [0020](0020-retirada-dos-paineis.md); frases em aberto)

## Pedido
1. Fixar a busca "Linhas" e alterar, ou remover se for melhor, as três frases da abertura.
2. Definir primeiro onde haverá frases e depois quais; ver as opções no demo.

## Solução
- Busca Linhas gravada no demo (D65).
- O painel com quatro textos para a abertura foi trocado pelo painel "Lugares das frases": cada lugar numerado das telas pode ser ligado ou desligado, com três opções prontas (todas, sugerida e enxuta). A escolha fica no endereço e vale no modo celular. Os textos são os que já estavam.
- Critério da sugestão: frase só onde ajuda a decidir ou agir, sem repetir a mensagem na tela.
- Para a etapa dos textos, ficaram propostos para o título: "Encontre profissionais em Minas Gerais." e "Encontre profissionais perto de você.".

Feito direto, sem os agentes.

## Arquivos
`docs/design/demo-v2.html`, `docs/design/README.md` e brain.

## Reaproveitado
O painel de opções do demo ([0018](0018-opcoes-de-busca.md)) e a janela de cidade.

## Reutilizável
Nada entrou no catálogo.

## Verificação
Edge sem janela, em 360 e 1280 px, com todas, sugerida, enxuta e nenhuma frase, em início, resultados e dois perfis: lugares certos em cada opção, sem rolagem lateral nem elemento fora da tela, sem erro de script; painel, rolagem mantida ao marcar, janela de login e modo celular conferidos. Não testado em celular real, Firefox, Safari, teclado ou leitor de tela.

## Armadilhas
- Na barra compacta, o botão de cidade herdava a letra pequena do rótulo: o estilo do rótulo vale só para o filho direto.
- O número do lugar precisa flutuar; dentro do texto, ele mudava a quebra das linhas.

## Depois da escolha
Retirar do demo as frases dos lugares descartados, o painel, os números e os estilos que sobrarem, e registrar a decisão.
