# Catálogo de reaproveitamento

Consultar antes de criar qualquer coisa. Registrar só o que existe no código.

| Nome | Tipo | Caminho | O que faz | Importar de | Solução |
|---|---|---|---|---|---|
| `appName` | constante | `shared/core/src/app-info.ts` | Nome do produto em um só lugar | `@app/core` | 0005 |
| `motionTokens` | tema | `shared/ui/src/theme.ts` | Duração, distância e curva das animações | uso interno de `shared/ui` (não exportado) | 0005 |
| `SlideUp` | componente | `shared/ui/src/slide-up.tsx` | Faz o conteúdo subir ao aparecer, sem escondê-lo; respeita movimento reduzido | `@app/ui` | 0005 |

Tipos: componente, função, hook, constante, tema, tipo, validação, consulta, tabela, política de acesso.
