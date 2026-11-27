# ProjetoFreelancer (nome provisório)

Vitrine de profissionais e serviços para Android, iOS e web, com lançamento em Minas Gerais.
Responda sempre em português do Brasil.

## Antes de implementar qualquer coisa

1. Leia `brain/INDEX.md`. Abra somente os arquivos ligados à tarefa; quando um arquivo for índice, abra só as partes necessárias.
2. Procure em `brain/catalogo.md` algo que já resolva o pedido, total ou parcialmente.
3. Procure em `brain/solucoes/` um pedido parecido.
4. Reaproveite ou estenda o que existe. Só crie algo novo se nada servir, e diga o motivo.
5. Confirme no código que o item citado no brain ainda existe. Se divergir, o código vale e o brain deve ser corrigido.

## Depois de implementar

Use o mapa de atualização de `brain/padroes/documentacao.md`.

1. Registre o pedido em `brain/solucoes/` a partir de `_modelo.md`.
2. Atualize `brain/catalogo.md` com o que ficou reutilizável.
3. Decisão nova ou alterada: registre no arquivo do tema indicado em `brain/decisoes.md`.
4. Atualize `brain/INDEX.md` e `brain/pendencias.md`.

A tarefa só está concluída depois desses registros.

## Agentes

Pedido médio ou grande segue `brain/papeis/orquestrador.md`. Pedido pequeno é feito direto.
Antes de alterar `backend/`, `frontend/` ou `shared/`, leia as instruções da área em `brain/instrucoes/`.

## Regras fixas

- Dúvida é perguntada ao usuário, para alinhar as expectativas; não escolher por ele em silêncio (D61). Consulte antes o brain e o código e pergunte o que continuar em aberto, de forma objetiva e com opções. Agente que não fala com o usuário devolve a dúvida a quem o acionou.
- Exemplo visual para o usuário escolher é mostrado no demo (`docs/design/README.md`) (D66).
- Siga `brain/arquitetura.md` e `brain/padroes.md`.
- Todo bug corrigido que pode voltar ganha um teste automatizado (`brain/padroes/testes.md`).
- Use os nomes de `brain/glossario.md`. Termo novo entra lá antes de ir para o código.
- Item marcado como **proposta** precisa de confirmação do usuário antes de virar código.
- Nunca grave senhas, chaves ou dados pessoais reais no código ou no brain.
