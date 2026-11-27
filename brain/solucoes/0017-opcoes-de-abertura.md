# 0017: opções de abertura do início

- Data: 2026-11-27
- Tags: design, demo, início, abertura, frase, busca, HTML
- Status: concluída (D64)

## Pedido
Fixar o azul atual com a faixa de convite em azul e apresentar a frase "Quem resolve, perto de você." de outra forma.

## Solução
Cores gravadas no demo (D63) e painel "Opções de abertura" com a atual e três novas: Contraste, Editorial e Frase que busca. A escolha fica no endereço e vale no modo celular. Feito direto, sem os agentes.

## Arquivos
`docs/design/demo-v2.html`, `docs/design/README.md` e brain.

## Reaproveitado
A busca, as categorias e o painel de opções do demo ([0016](0016-opcoes-de-cor.md)).

## Reutilizável
Nada entrou no catálogo.

## Verificação
Edge sem janela, em 360 e 1280 px, nas quatro aberturas: sem rolagem lateral nem texto fora da tela, sem erro de script; painel, busca pela frase e modo celular conferidos. Não testado em celular real, Firefox ou Safari.

## Armadilhas
- O ajuste da largura das listas na frase (`field-sizing`) não existe em todos os navegadores; sem ele, a lista fica com a largura da opção mais longa.
- Faixa azul precisa de contorno de foco branco.

## Escolha
Editorial. As demais aberturas e o painel saíram do demo.
