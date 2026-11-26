# Instruções de backend

Valem para `backend/`. Ainda não há código: as regras entram em uso na fase 2 da história 0001.

## Regras [B]
Violar uma delas reprova a revisão.

| Nº | Regra | Fonte | Quem verifica |
|---|---|---|---|
| B01 | Toda mudança no banco é uma migração em `backend/supabase/migrations/`; migração já aplicada não é editada | backend | revisor |
| B02 | Toda tabela nasce com Row Level Security e políticas testadas no banco, inclusive o acesso aos dados de outro usuário | D38 | testes e revisor |
| B03 | Regras de acesso e visibilidade ficam no banco; funções de servidor servem às integrações externas | D32 | revisor |
| B04 | Entrada validada no servidor com os esquemas de `shared/core` | D45 | testes e revisor |
| B05 | Toda coluna tem tipo e restrições que recusam valor inválido, mesmo com a API chamada direto | D45 | testes e revisor |
| B06 | Chave administrativa só no servidor | segurança | revisor |
| B07 | Logs sem documentos, senhas, tokens ou dados pessoais | segurança | revisor |
| B08 | Tabelas e colunas em inglês, em snake_case, com os nomes do glossário | glossário | revisor |

A ferramenta dos testes de política no banco está em aberto.

## Como é
Ver [como-e.md](../como-e.md): hoje só o de teste se aplica. Os de migração, política de acesso e função entram junto com o primeiro código de cada um.

## Onde ler
- Segurança: [segurança](../arquitetura/seguranca.md)
- Validação e erros: [validação e erros](../padroes/validacao-e-erros.md)
- Tabelas: [modelo de dados](../../docs/modelo-de-dados.md) (proposta: confirmar antes de virar código)
