# 0008: divisão e preenchimento dos documentos

- Data: 2026-11-26
- Tags: documentação, brain, índice, README, tokens
- Status: concluída

## Pedido
Dividir os arquivos em partes e preencher os `.md` incompletos.

## Solução
`projeto`, `arquitetura`, `padroes` e `decisoes` viraram índices, com as partes em pastas de mesmo nome (D50). Os caminhos antigos continuam válidos. O texto foi copiado das seções originais, sem reescrita. READMEs preenchidos a partir do código e criados em cada app e pacote. O código não foi dividido: os arquivos já são pequenos.

## Arquivos
`brain/`, `AGENTS.md`, `README.md`, `docs/README.md`, `backend/README.md`, READMEs de `frontend/` e `shared/`.

## Reaproveitado
O fluxo de índice da 0001 e os atalhos da 0002.

## Reutilizável
O formato de índice e partes para documentos longos. Nada em código.

## Verificação
Nenhuma linha de conteúdo perdida na divisão (as diferenças são caminhos atualizados e duas correções em `arquitetura/camadas.md`), as decisões D01 a D50 aparecem uma vez cada, nenhum link relativo quebrado e `corepack pnpm check` aprovado, ainda sem testes escritos.

## Armadilhas
- Decisão nova vai no arquivo do tema e também na tabela do índice.
- O Prettier ignora `.md`: tabelas e links precisam de conferência à parte.
