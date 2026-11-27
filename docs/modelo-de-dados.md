# Modelo de dados

Status: **aprovado** em 2026-11-27 (D69). Cobre somente a história 0001. A regra de formato de `full_name` segue a D53 e a D68.

E-mail, senha e confirmação ficam em `auth.users`, controlada pelo Supabase.

## Tabelas

### `users`: dados da conta
| Coluna | Tipo | Restrições |
|---|---|---|
| `id` | uuid | chave primária, referência a `auth.users` |
| `full_name` | text | obrigatória; 3 a 120 caracteres; nome e sobrenome; só letras do alfabeto latino, espaço, hífen e apóstrofo |
| `status` | `account_status` | obrigatória; `active`, `suspended` ou `deleted`; começa em `active` |
| `adult_declared_at` | timestamptz | vazia até a declaração |
| `created_at`, `updated_at` | timestamptz | obrigatórias, preenchidas pelo banco |

### `terms_documents`: versões publicadas
| Coluna | Tipo | Restrições |
|---|---|---|
| `id` | uuid | chave primária |
| `kind` | `terms_kind` | `terms_of_use` ou `privacy_policy` |
| `version` | text | obrigatória; única por `kind` |
| `published_at` | timestamptz | obrigatória |

### `terms_acceptances`: aceites
| Coluna | Tipo | Restrições |
|---|---|---|
| `user_id` | uuid | referência a `users` |
| `terms_document_id` | uuid | referência a `terms_documents` |
| `accepted_at` | timestamptz | preenchida pelo banco |

Chave primária: `user_id` e `terms_document_id`.

### `user_roles`: papéis de acesso (D41)
| Coluna | Tipo | Restrições |
|---|---|---|
| `user_id` | uuid | referência a `users` |
| `role` | `access_role` | somente `admin` |
| `granted_at` | timestamptz | preenchida pelo banco |

Chave primária: `user_id` e `role`. Cliente e profissional não são papéis desta tabela: toda conta é cliente, e é profissional quem tem perfil profissional.

## Acesso
| Tabela | Leitura | Escrita pelo usuário |
|---|---|---|
| `users` | a própria linha | somente `full_name`, com a conta ativa |
| `terms_documents` | todos | nenhuma |
| `terms_acceptances` | os próprios | somente por função do banco |
| `user_roles` | os próprios | nenhuma |

## Regras no banco
- Um gatilho cria a linha em `users` quando a conta é criada.
- No cadastro com e-mail, o gatilho recusa a conta sem nome válido, declaração de idade e aceite.
- No Google, a declaração e o aceite são pedidos depois da primeira entrada, por função do banco.
- A conta só acessa dados protegidos se estiver ativa, com declaração e aceite (critérios 6 e 20).
- Anonimizar (D42): trocar o nome, marcar `deleted` e remover os dados de `auth.users`, sem apagar os registros ligados à conta.

## Fica para depois
CPF, telefone, perfil profissional e histórico de suspensões.

## Nomes
`AccountStatus`, `TermsDocument`, `TermsAcceptance` e `AccessRole` estão no [glossário](../brain/glossario.md).
