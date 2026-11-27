# 0020: imagem na abertura e retirada dos exemplos do demo

- Data: 2026-11-27
- Tags: design, demo, início, abertura, imagem, ilustração, frases, HTML
- Status: parcial (imagem da abertura em aberto)

## Pedido
1. A abertura do início está sem graça: acrescentar uma imagem ilustrativa.
2. Mostrar os exemplos visuais no demo (D66), emulando os tipos de imagem; origem: gerada por IA.
3. Em seguida: retirar os exemplos de frases e de abertura, fazer o commit e abrir o PR.

## Solução
- Um painel com posições e tipos de imagem chegou a ser montado no demo e foi desfeito antes do commit, a pedido do usuário. A conferência no navegador foi interrompida.
- O painel "Lugares das frases", os números e os estilos que sobraram saíram do demo. As frases ficaram todas, como estavam.
- A abertura continua a aprovada (D64, D65), sem imagem.

Feito direto, sem os agentes.

## Arquivos
`docs/design/demo-v2.html`, `docs/design/README.md`, `AGENTS.md` e brain.

## Reaproveitado
A lista de "Depois da escolha" da [0019](0019-opcoes-de-frases.md).

## Reutilizável
Nada entrou no catálogo.

## Verificação
Marcação das telas de início, resultados, dois perfis e modo celular montada em Node, com DOM mínimo, antes e depois: igual, descontados os números das frases. Não conferido em navegador depois da retirada.

## Armadilhas
A conferência interrompida pode ter deixado um Edge sem janela aberto no computador.
