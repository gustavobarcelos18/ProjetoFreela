# Interface (`@app/ui`)

Componentes e animações usados pelo site e pelo app. Não depende do Next.js nem do Supabase.

## Exporta
| Nome | Arquivo | O que faz |
|---|---|---|
| `SlideUp` | `src/slide-up.tsx` | Faz o conteúdo subir ao aparecer, sem escondê-lo; respeita movimento reduzido |
| `@app/ui/theme.css` | `src/theme.css` | Tema do Tailwind com o visual aprovado (D62) e estilos base |

## Interno ao pacote
| Nome | Arquivo | O que é |
|---|---|---|
| `motionTokens` | `src/theme.ts` | Duração, distância e curva das animações |

## Tema
- Cada app importa `@app/ui/theme.css` uma vez; o arquivo já traz o Tailwind e a fonte Inter embutida.
- A paleta, os cantos e as sombras padrão do Tailwind foram removidos: só existem os do tema. Exemplos: `bg-accent`, `text-muted`, `rounded-md`, `shadow-card`.
- Textos: `text-display`, `text-title-1` a `text-title-3` e `text-lead`. `h1` a `h3` já usam os títulos.
- Largura da página: `max-w-page`. Duas colunas ou mais: a partir de `lg` (960 px).
- Duração e curva das animações continuam em `src/theme.ts`.

## Uso
Importar por `@app/ui`. Componente novo é exportado em `src/index.ts` e registrado no [catálogo](../../brain/catalogo.md).

Regras de animação: [instruções de frontend](../../brain/instrucoes/frontend.md).
