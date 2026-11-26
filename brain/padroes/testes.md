# Testes

Arquivos do Vitest terminam em `.test.ts` ou `.test.tsx`.

## Cobertura (D59)
- 100% de linhas, ramos, funções e instruções. O `check` falha abaixo disso.
- Hoje a medição cobre somente `shared/core` (`vitest.config.js`). Pacote que ganhar testes entra no `include`, com a mesma meta.
- Excluir arquivo da medição ou usar comentário para ignorar trecho (`v8 ignore`) exige a aprovação do usuário, com o motivo.
- Cobertura não basta: todo teste confere um comportamento. Teste sem asserção, ou escrito só para somar cobertura, reprova a revisão.

## Regressão (D52)
- Todo bug corrigido que pode voltar a acontecer ganha um teste automatizado, junto com a correção.
- O teste reproduz o bug: falha sem a correção e passa com ela.
- Usar Vitest quando ele conseguir reproduzir o bug; teste no banco ou Playwright quando não conseguir.

## Ponta a ponta (D51)
- Playwright cobre ao menos os fluxos principais: cadastro e login, envio de documento, aprovação pelo admin, busca e contato.
- Rodar sempre que necessário, inclusive em outros fluxos, navegando pelo site e lendo capturas e rastros.
- O que o Vitest consegue testar não vira teste de ponta a ponta.
- Fora do pre-commit.
