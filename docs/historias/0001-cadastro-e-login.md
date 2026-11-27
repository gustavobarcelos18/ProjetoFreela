# 0001: cadastro e login

Status: **aprovada** em 2026-11-26 (D39 a D46).

## Pedido original
História de cadastro e login, primeira funcionalidade do MVP.

## História
Como visitante, quero criar uma conta e entrar nela, para contatar profissionais ou oferecer meus serviços com a mesma conta.

## Critérios de aceite

### Cadastro
1. O visitante cria conta com nome, e-mail e senha de pelo menos 8 caracteres. Senhas comuns são recusadas.
2. A conta só entra depois de confirmar o e-mail.
3. O visitante cria conta ou entra com o Google.
4. O mesmo e-mail, usado com senha e com Google, resulta em uma única conta.
5. Cadastrar um e-mail já existente não revela que ele existe.
6. A conta só é usada depois do aceite dos termos e da política de privacidade, também no Google. Ficam registradas a versão e a data.
7. O cadastro exige declarar ter 18 anos ou mais.
8. O cadastro não pede CPF (D21).
9. Toda conta nova começa como cliente, sem perfil profissional.

### Entrada e saída
10. Credenciais erradas mostram uma mensagem única, sem indicar qual campo falhou.
11. Tentativas repetidas são limitadas.
12. A sessão continua ao recarregar a página.
13. Ao sair, as páginas protegidas deixam de abrir.
14. Quem abre uma página protegida sem login é levado à entrada e volta a ela depois. O destino só pode ser uma página do próprio site.
15. É possível redefinir a senha por e-mail, sem revelar se o e-mail existe.

### Acesso, validação e telas
16. Cada usuário lê e altera somente os próprios dados; há teste tentando acessar os de outro.
17. Nenhuma chave administrativa chega ao navegador.
18. As telas tratam carregando, erro e sucesso, funcionam no celular e pelo teclado, e têm rótulos.
19. Todo campo é validado na tela e recusado pelo servidor quando inválido, mesmo com a API chamada direto (D45).
20. Conta suspensa ou excluída não acessa dados protegidos (D40).

## Fases
Cada fase termina em um PR (D47).

| Fase | Entrega | Critérios | Depende de |
|---|---|---|---|
| 0 | Repositório, GitHub Actions e SonarQube | | Repositório |
| 1 | Validações em `shared/core`, com Vitest e cobertura | 1, 7, 19 | |
| 2 | Supabase local, primeira migração, políticas e testes no banco | 6, 9, 16, 19, 20 | Docker, modelo de dados aprovado |
| 3 | Cadastro com e-mail: `shared/api`, `shared/features` e tela | 1, 2, 5 a 8, 17 a 19 | Fases 1 e 2 |
| 4 | Entrada, saída, página protegida e nova senha | 10 a 15, 18 | Fase 3 |
| 5 | Entrada com o Google | 3, 4, 6 | Credenciais do Google |

Fase 1: validações prontas (`brain/solucoes/0009-validacoes-do-cadastro.md`).

Modelo de dados aprovado (D69). A fase 2 também aplica a D67 e a D68 em `shared/core` e no banco.

## Testes
- Vitest: validações.
- Banco: políticas de acesso e restrições.
- Playwright: um fluxo de cadastro, confirmação, entrada e saída. O Google é conferido manualmente.

## Fora do escopo
- Coleta do CPF e do telefone (histórias próprias)
- Perfil profissional e alternância de papel na tela
- Tela de exclusão de conta (história própria, obrigatória antes do lançamento)
- Tela para suspender contas
- Login por SMS e pela Apple
- Telas no app
- Painel de administração
- Texto final dos termos e da privacidade (depende do jurídico)

## O que pode ser reaproveitado
`appName`, `SlideUp` e `motionTokens` (ver `brain/catalogo.md`).

## O que será criado
`backend/` (primeira migração e políticas), `shared/api`, `shared/features` e as telas no site, porque ainda não existe nada que atenda.

## Restrições
- Até o jurídico ser resolvido: somente dados fictícios e textos provisórios.
