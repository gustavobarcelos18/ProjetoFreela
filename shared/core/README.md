# Núcleo (`@app/core`)

Tipos e validações usados por todo o projeto. Não depende de React, Supabase, frontend nem backend.

## Exporta
| Nome | Arquivo | O que é |
|---|---|---|
| `appName` | `src/app-info.ts` | Nome provisório do produto |

## Uso
Importar por `@app/core`. O que for público precisa ser exportado em `src/index.ts`.

Exceção atual: `frontend/mobile/capacitor.config.ts` importa o arquivo pelo caminho relativo.

## Planejado
Validações do cadastro com Zod e testes com Vitest: fase 1 da [história 0001](../../docs/historias/0001-cadastro-e-login.md).
