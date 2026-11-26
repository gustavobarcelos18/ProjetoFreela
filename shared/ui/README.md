# Interface (`@app/ui`)

Componentes e animações usados pelo site e pelo app. Não depende do Next.js nem do Supabase.

## Exporta
| Nome | Arquivo | O que faz |
|---|---|---|
| `SlideUp` | `src/slide-up.tsx` | Faz o conteúdo subir ao aparecer, sem escondê-lo; respeita movimento reduzido |

## Interno ao pacote
| Nome | Arquivo | O que é |
|---|---|---|
| `motionTokens` | `src/theme.ts` | Duração, distância e curva das animações |

## Uso
Importar por `@app/ui`. Componente novo é exportado em `src/index.ts` e registrado no [catálogo](../../brain/catalogo.md).

Regras de animação: [instruções de frontend](../../brain/instrucoes/frontend.md).
