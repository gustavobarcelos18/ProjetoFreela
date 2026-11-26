# 0001: cadastro e login

Status: **aguardando aprovação**.

## Pedido original
História de cadastro e login, primeira funcionalidade do MVP.

## História
Como visitante, quero criar uma conta e entrar nela, para contatar profissionais ou oferecer meus serviços com a mesma conta.

## Critérios de aceite
Itens com "(sugestão)" dependem das perguntas em aberto.

### Cadastro
1. O visitante cria conta com nome, e-mail e senha de pelo menos 8 caracteres (sugestão).
2. A conta só entra depois de confirmar o e-mail (sugestão).
3. O visitante cria conta ou entra com o Google.
4. O mesmo e-mail, usado com senha e com Google, resulta em uma única conta.
5. Cadastrar um e-mail já existente não revela que ele existe.
6. A conta só é usada depois do aceite dos termos e da política de privacidade, também no Google. Ficam registradas a versão e a data.
7. O cadastro exige declarar ter 18 anos ou mais (sugestão).
8. O cadastro não pede CPF (D21).
9. Toda conta nova começa como cliente, sem perfil profissional.

### Entrada e saída
10. Credenciais erradas mostram uma mensagem única, sem indicar qual campo falhou.
11. Tentativas repetidas são limitadas.
12. A sessão continua ao recarregar a página.
13. Ao sair, as páginas protegidas deixam de abrir.
14. Quem abre uma página protegida sem login é levado à entrada e volta a ela depois. O destino só pode ser uma página do próprio site.
15. É possível redefinir a senha por e-mail, sem revelar se o e-mail existe.

### Acesso e telas
16. Cada usuário lê e altera somente os próprios dados; há teste tentando acessar os de outro.
17. Nenhuma chave administrativa chega ao navegador.
18. As telas tratam carregando, erro e sucesso, funcionam no celular e pelo teclado, e têm rótulos.

## Testes
- Vitest: validações.
- Banco: políticas de acesso.
- Playwright: um fluxo de cadastro, confirmação, entrada e saída. O Google é conferido manualmente.

## Fora do escopo
- Coleta do CPF (história própria, usada pelo contato e pelo perfil profissional)
- Perfil profissional e alternância de papel na tela
- Exclusão de conta (história própria, obrigatória antes do lançamento)
- Login por SMS e pela Apple
- Telas no app
- Painel de administração
- Texto final dos termos e da privacidade (depende do jurídico)

## O que pode ser reaproveitado
`appName`, `SlideUp` e `motionTokens` (ver `brain/catalogo.md`).

## O que será criado
`backend/` (primeira migração e políticas), `shared/api`, `shared/features` e as telas no site, porque ainda não existe nada que atenda.

## Dependências
- Docker ou equivalente, para o Supabase local.
- Credenciais do Google para os critérios 3 e 4.
- Até o jurídico ser resolvido: somente dados fictícios e textos provisórios.

## Perguntas em aberto
1. Exigir confirmação de e-mail antes da primeira entrada? Sugestão: sim.
2. Clientes também precisam ter 18 anos ou mais? Sugestão: sim, por declaração.
3. Nome, e-mail e senha bastam no cadastro? Sugestão: sim.
4. Senha com no mínimo 8 caracteres? Sugestão: sim.
