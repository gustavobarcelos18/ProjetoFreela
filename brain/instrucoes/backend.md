# Instruções de backend

- Toda mudança no banco é uma migração em `backend/supabase/migrations/`; migração já aplicada não é editada.
- Toda tabela nasce com Row Level Security e políticas testadas.
- Entrada validada no servidor com os esquemas de `shared/core`.
- Toda coluna tem tipo e restrições que recusam valor inválido (`brain/padroes/validacao-e-erros.md`).
- Regras de acesso e visibilidade ficam no banco; funções de servidor servem às integrações externas (D32).
- Chave administrativa só no servidor.
- Logs sem documentos, senhas, tokens ou dados pessoais.
- Tabelas e colunas em inglês, em snake_case.

## Testes
- Políticas de acesso são testadas no banco (D38), inclusive o acesso aos dados de outro usuário. A ferramenta está em aberto.

## Onde ler
- Segurança: `brain/arquitetura/seguranca.md`
- Validação e erros: `brain/padroes/validacao-e-erros.md`
- Tabelas: `docs/modelo-de-dados.md` (proposta: confirmar antes de virar código)
