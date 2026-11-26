# 0007: decisões para codificar, Git e integração contínua

- Data: 2026-11-26
- Tags: decisões, validação, cadastro, busca, Git, PR, fases, GitHub Actions, SonarQube
- Status: parcial (PR da fase 0 integrado; falta conferir o workflow e configurar o SonarQube)

## Pedido
Fechar o que faltava para codificar, criar os commits, ter GitHub Actions desde o início, trabalhar em fases com PR ao fim de cada uma e acionar o SonarQube.

## Solução
Decisões D39 a D49. História 0001 aprovada e dividida em fases. Modelo de dados e busca registrados como proposta. Workflow com `check`, `build` e SonarQube, com as actions presas ao identificador do commit.

## Arquivos
`.github/workflows/ci.yml`, `sonar-project.properties`, `docs/integracao-continua.md`, `docs/modelo-de-dados.md`, `docs/busca.md`, `docs/historias/0001-cadastro-e-login.md`, `docs/estrutura-ia.md` e `brain/`.

## Reaproveitado
O comando `check` e os levantamentos da 0006.

## Reutilizável
Nada em código.

## Verificação
`pnpm install --frozen-lockfile`, `check` e `build` locais. O workflow ainda não rodou no GitHub.

## Armadilhas
- No computador da empresa, o `curl` falha na checagem de revogação do certificado; o `git` funciona.
- O comando `gh` não está instalado: o PR é aberto pelo site.
- O repositório informado estava público, contrariando a D37: conferir a visibilidade antes do primeiro envio.
