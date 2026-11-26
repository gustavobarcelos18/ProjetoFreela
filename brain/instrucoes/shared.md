# Instruções de shared

Valem para `shared/`. Em `shared/ui` e `shared/features` valem também as regras de tela de [frontend.md](frontend.md).

## Regras [B]
Violar uma delas reprova a revisão.

| Nº | Regra | Fonte | Quem verifica |
|---|---|---|---|
| S01 | `shared/core` não depende de React, Supabase, frontend nem backend | camadas | dependency-cruiser |
| S02 | `shared/ui` não depende do Next.js nem do Supabase; `shared/api` não depende de `shared/ui`, frontend nem backend | camadas | dependency-cruiser |
| S03 | `shared/features` não depende do Next.js nem de um app; cada app fornece a navegação | D33 | revisor |
| S04 | Um conceito tem um único tipo e uma única validação, em `shared/core` | código | revisor |
| S05 | Antes de criar, consultar o catálogo e o código; na segunda necessidade, extrair | código | jscpd e revisor |
| S06 | O que outras camadas usam é exportado no `src/index.ts` do pacote e importado pelo nome do pacote | catálogo | typecheck e revisor |
| S07 | Todo campo tem um esquema em `shared/core`, testado com valores aceitos e recusados | D45 | testes e revisor |

## Como é
Ver [como-e.md](../como-e.md): validação, teste e componente.

## Onde ler
- Limites e nomes: [código](../padroes/codigo.md)
- Validação e erros: [validação e erros](../padroes/validacao-e-erros.md)
- Dependências: [camadas](../arquitetura/camadas.md)
