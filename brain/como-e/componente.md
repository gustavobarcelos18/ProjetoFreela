# Como é: componente

Referência: `shared/ui/src/slide-up.tsx`.
Regras: S02, S06 em [shared](../instrucoes/shared.md); F06, F07 e F11 em [frontend](../instrucoes/frontend.md).

## Esqueleto
```tsx
'use client';

import type { ReactNode } from 'react';
import { motionTokens } from './theme';

// Comentário com o motivo do comportamento.
export function NomeDoComponente({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}
```

## Passos
1. Procurar no [catálogo](../catalogo.md).
2. Um componente por arquivo em `shared/ui/src/`, com nome em kebab-case e exportação nomeada.
3. Valores visuais vêm de `theme.css` e os de animação, de `theme.ts`.
4. Exportar no `src/index.ts` e registrar no catálogo e no README do pacote.

## Armadilhas
- `'use client'` só quando o componente precisa do navegador.
- O conteúdo fica visível antes de o JavaScript carregar: animar posição, não esconder.
- Respeitar movimento reduzido (`MotionConfig reducedMotion="user"`).
