# 0018: opções de busca e escolha de cidade

- Data: 2026-11-27
- Tags: design, demo, busca, cidade, filtro, janela, HTML
- Status: concluída (D65)

## Pedido
Fixar a abertura Editorial (D64) e mudar a área de busca e de escolha da cidade.

## Solução
Painel "Opções de busca" com a atual e três novas: Linhas, Blocos e Campo único. As três usam a mesma janela de cidade, com filtro que ignora acentos e aviso quando nada é encontrado, porque uma lista simples não serve para todas as cidades de Minas (D16, D28). O demo traz só parte delas. Feito direto, sem os agentes.

## Arquivos
`docs/design/demo-v2.html`, `docs/design/README.md` e brain.

## Reaproveitado
A janela de diálogo e o painel de opções do demo ([0017](0017-opcoes-de-abertura.md)).

## Reutilizável
Nada entrou no catálogo. A janela de cidade serve de referência para um componente.

## Verificação
Edge sem janela, em 360 e 1280 px: quatro opções sem rolagem lateral nem elemento fora da tela; filtro, busca sem acento, lista vazia, escolha da cidade, resultados, modo celular e nenhum erro de script. Não testado em celular real (inclusive o teclado sobre a janela), Firefox, Safari, teclado ou leitor de tela.

## Armadilhas
- A lista de profissionais é fictícia e não muda com a cidade escolhida.

## Escolha
Linhas. As demais opções e o painel saíram do demo ([0019](0019-opcoes-de-frases.md)); na barra dos resultados a lista curta de cidades deu lugar à mesma janela.
