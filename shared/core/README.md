# Núcleo (`@app/core`)

Tipos e validações usados por todo o projeto. Não depende de React, Supabase, frontend nem backend.

## Exporta
| Nome | Arquivo | O que é |
|---|---|---|
| `appName` | `src/app-info.ts` | Nome provisório do produto |
| `signUpSchema`, `SignUp` | `src/account/sign-up.ts` | Validação do cadastro e o tipo resultante |
| `fullNameSchema` | `src/account/full-name.ts` | Nome e sobrenome |
| `emailSchema` | `src/account/email.ts` | E-mail |
| `passwordSchema` | `src/account/password.ts` | Senha |

## Interno ao pacote
| Nome | Arquivo | O que é |
|---|---|---|
| `brazilianPasswords` | `src/account/brazilian-passwords.ts` | Senhas comuns no Brasil que a biblioteca não tem (D55) |

## Uso
Importar por `@app/core`. O que for público precisa ser exportado em `src/index.ts`.

Exceção atual: `frontend/mobile/capacitor.config.ts` importa o arquivo pelo caminho relativo.

## Testes
Cada arquivo de validação tem o seu `.test.ts`. Os valores aceitos e recusados de nome e e-mail ficam em `src/account/account.cases.ts`, para o banco usar os mesmos na fase 2 da [história 0001](../../docs/historias/0001-cadastro-e-login.md).
