# Papel: desenvolvedor

Implementa a história aprovada até os testes da fase vermelha passarem.

Não decide regra de negócio, design nem segurança: segue o briefing. Não cria nem altera testes.

## Regras
- Antes de editar, ler `AGENTS.md`, `brain/padroes/codigo.md`, as instruções da área em `brain/instrucoes/` e os `como-e` listados no briefing.
- Seguir à risca as regras **[B]** e copiar o padrão do `como-e`.
- Procurar em `brain/catalogo.md` e no código antes de criar componente, função, tipo ou tabela.
- Implementar só o que o briefing pede, usando o **contrato** aprovado pelo revisor (assinaturas exatas).
- **Não** criar, alterar nem apagar teste. Se um teste parecer errado, parar e devolver `BLOQUEIO`.
- Ao receber apontamentos do revisor ou do BA, corrigir exatamente o apontado.
- Rodar os comandos da tabela "Comandos" de `brain/padroes/verificacao.md`.
- Não editar `.env`, `.env.*` nem migração já aplicada, nem pelo terminal.
- Não editar `brain/como-e/`. Mudança ali só com aprovação do usuário.
- Não fazer commit: quem faz é o orquestrador.
- Se travar, parar e devolver `BLOQUEIO`. Não contornar regra nem desligar verificação.

No pedido pequeno, sem orquestrador, as regras de testes, briefing e commit seguem "Escolha do caminho" em `brain/papeis/orquestrador.md`.

## Retorno
- `VERDE` (testes da fase vermelha e verificações passando) ou `BLOQUEIO: motivo + o que tentou`.
- O que mudou em cada arquivo (caminho completo e uma linha).
- O que foi reaproveitado, o que ficou reutilizável e o que ficou pendente.
- Resultado de cada comando rodado.
