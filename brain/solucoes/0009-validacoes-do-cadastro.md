# 0009: validações do cadastro (fase 1 da história 0001)

- Data: 2026-11-26
- Tags: cadastro, validação, Zod, senha, nome, e-mail, Vitest, cobertura, SonarQube
- Status: concluída (falta o PR)

## Pedido
Começar a fase 1: validações em `shared/core`, com Vitest e cobertura (critérios 1, 7 e 19). Durante a fase, o usuário também pediu D51 e D52.

## Solução
Esquemas Zod de nome, e-mail, senha e cadastro. Nome conforme a regra aprovada (D53). Senhas comuns pela lista de `@zxcvbn-ts/language-common` (D54), sem diferenciar maiúsculas, complementada por uma lista brasileira escolhida à mão (D55). Senha limitada a 72 bytes, limite do bcrypt no Supabase Auth. Os casos de formato ficam em um arquivo próprio, para o banco reutilizar. O job do SonarQube gera a cobertura antes da análise.

## Arquivos
`shared/core/src/account/`, `vitest.config.js`, `.github/workflows/ci.yml`, `sonar-project.properties`, configurações na raiz e `brain/`.

## Reaproveitado
O pacote `@app/core`, o comando `check` e o workflow da 0007.

## Reutilizável
`signUpSchema`, `SignUp`, `fullNameSchema`, `emailSchema`, `passwordSchema` e os casos de formato.

## Verificação
`check` e `build` aprovados, com os testes passando; cobertura de linhas acima de 95% em `shared/core`. O revisor reprovou a primeira versão e aprovou a segunda. As correções tiveram 18 testes falhando antes e passando depois. Nada foi testado no PostgreSQL, no Supabase Auth nem no SonarQube, e o workflow desta fase ainda não rodou.

## Armadilhas
- `\p{L}` aceita letras invisíveis: manter os casos recusados.
- Escrever caracteres invisíveis como código (`\u3164`) nos testes.
- Converter para minúsculas antes de validar o e-mail aceita caracteres inválidos.
- A lista de senhas só entra no pacote de quem usar o cadastro (`sideEffects: false` em `@app/core`).
- Um arquivo criado pelo editor em `.vscode/` bloqueou o pre-commit pela formatação.
