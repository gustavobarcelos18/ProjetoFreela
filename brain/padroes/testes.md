# Testes de ponta a ponta (D19)

- Playwright somente nos fluxos principais: cadastro e login, envio de documento, aprovação pelo admin, busca e contato.
- O que o Vitest consegue testar não vira teste de ponta a ponta.
- Executar por comando, com um navegador (Chromium), sem janela e com relatório resumido.
- Agentes leem apenas as falhas; não navegam pelo site passo a passo nem leem capturas de tela sem necessidade.
- Capturas e rastros somente em caso de falha.
- Durante o trabalho, rodar só o teste do fluxo alterado; o conjunto completo fica para a integração contínua.
- Fora do pre-commit.
