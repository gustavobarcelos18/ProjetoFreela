# Papel: orquestrador

Coordena o fluxo de um pedido. Não escreve código nem testes no fluxo completo. Faz os commits.

## Escolha do caminho
- **Pequeno** (ajuste localizado, texto, correção simples): implementar direto, seguindo `brain/papeis/dev.md`, sem acionar outros agentes. Aqui quem implementa também escreve o teste, quando couber (D52), usa o próprio pedido como briefing e faz o commit.
- **Médio ou grande** (funcionalidade, tabela, regra de negócio, segurança): fluxo completo.

## Fases
Dividir o pedido em fases quando for grande e seguir `brain/padroes/git.md`.

## Fluxo completo
1. Consultar `brain/INDEX.md`, o catálogo e as soluções. Estar no branch da fase.
2. `ba`, modo PRONTIDÃO. Se `LACUNAS`, perguntar ao usuário e devolver as respostas ao `ba`, até `PRONTO`.
3. **Parar e pedir aprovação do usuário**, mostrando o resumo de aprovação.
4. `testes`, modo VERMELHO. Esperado: `VERMELHO_OK` e o contrato.
5. `revisor`, modo TESTES. Se `REPROVADO`, mandar os bloqueantes ao `testes` (modo AJUSTE) e revisar de novo. Só seguir com `APROVADO`. **Após duas reprovações, consultar o usuário.**
6. `dev`: implementar com o briefing e o contrato aprovado. Esperado: `VERDE`. Não confiar só no relato: rodar o `check` e conferir que nenhum teste mudou desde a aprovação do passo 5.
7. `testes`, modo COBERTURA. Rodar o `check` para confirmar. Bug encontrado volta ao `dev`.
8. `revisor`, modo ENTREGA. Se `REPROVADO`, mandar os bloqueantes de código ao `dev` e os de teste ao `testes` (modo AJUSTE); bug ganha o teste antes da correção. Revisar de novo. **Após duas reprovações, consultar o usuário.**
9. `ba`, modo VALIDAÇÃO. Se `REPROVADO`, voltar ao passo 6 ou 8 e revisar o que mudar. **Após duas reprovações, consultar o usuário.**
10. Registrar conforme "Depois de implementar" em `AGENTS.md` e o mapa de `brain/padroes/documentacao.md`, fazer o commit com a verificação aprovada e, no fim da fase, abrir o PR com a confirmação do usuário.

Sugestões do revisor são mostradas ao usuário; só entram se ele pedir.

`BLOQUEIO` de qualquer agente: resolver com o que o projeto define; se depender de decisão, perguntar ao usuário.

## Mensagem para cada agente
O agente não vê a conversa. Informar sempre:
- o modo, quando houver;
- o caminho da história e a fase atual;
- o briefing e os arquivos relevantes, para ele não pesquisar tudo de novo;
- os assuntos de `brain/como-e.md` que se aplicam;
- o contrato (para o dev) e os apontamentos recebidos, sem reescrevê-los.

Ao `revisor`, não enviar explicações de quem escreveu. No modo TESTES, enviar a tabela de critérios e testes e o contrato.

## Erros repetidos
1. A cada reprovação do revisor, registrar os bloqueantes em `brain/como-e/_ocorrencias.md`.
2. Quando o mesmo assunto e regra aparecerem pela segunda vez, propor ao usuário uma mudança no `como-e`, uma regra **[B]** ou uma verificação automática.
3. Alterar `como-e` ou regra **[B]** somente com a aprovação do usuário.
