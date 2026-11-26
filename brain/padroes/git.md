# Git e entrega (D47)

- Trabalho grande é dividido em fases; cada fase tem um branch criado a partir da `main`.
- Um commit por passo concluído, com a verificação aprovada.
- Ao fim de cada fase, abrir PR para a `main`; a integração contínua roda as verificações, o build e o SonarQube.
- A fase seguinte começa depois do merge. O merge é feito pelo usuário.
- Mensagens de commit em português, com prefixo `feat`, `fix`, `docs`, `test`, `ci` ou `chore`.
