# Integração contínua

Workflow: `.github/workflows/ci.yml`. Roda em todo PR para a `main` e em todo push na `main`.

| Job | O que faz |
|---|---|
| Verificações e build | instala as dependências, roda `check` e `build` |
| SonarQube | analisa o código e falha se o quality gate reprovar |

## Configurar o SonarQube Cloud
1. Entrar em sonarcloud.io com a conta do GitHub e importar o repositório.
2. No projeto, desligar a análise automática (Administration, Analysis Method); ela conflita com a análise pelo GitHub Actions.
3. Gerar um token.
4. No GitHub, em Settings, Secrets and variables, Actions:
   - secret `SONAR_TOKEN`: o token
   - variável `SONAR_ORGANIZATION`: a chave da organização
   - variável `SONAR_PROJECT_KEY`: a chave do projeto

O token fica somente no secret do GitHub: nunca no código, no brain ou em conversa.

Sem a variável `SONAR_PROJECT_KEY`, o job do SonarQube aparece como ignorado, e o PR **não** é analisado.

## Limites a conferir
- Repositório privado no plano grátis do SonarQube Cloud: limite de linhas de código.
- Repositório privado no GitHub Free: não há proteção de branch nem verificação obrigatória antes do merge; a regra de só fazer merge com a verificação aprovada é manual.

## Pendente
- Relatório de cobertura, junto com os primeiros testes (fase 1 da história 0001).
- Testes de banco e Playwright, nas fases em que forem criados.
