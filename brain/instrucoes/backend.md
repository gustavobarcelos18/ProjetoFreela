# Instruções de backend

- Toda mudança no banco é uma migração em `backend/supabase/migrations/`; migração já aplicada não é editada.
- Toda tabela nasce com Row Level Security e políticas testadas.
- Entrada validada no servidor com os esquemas de `shared/core`.
- Regras de acesso e visibilidade ficam no banco; funções de servidor servem às integrações externas (D32).
- Chave administrativa só no servidor.
- Logs sem documentos, senhas, tokens ou dados pessoais.
- Tabelas e colunas em inglês, em snake_case.
