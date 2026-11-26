# Como é: teste

Referências: `shared/core/src/account/email.test.ts`, `password.test.ts` e `sign-up.test.ts`.
Regras: [testes](../padroes/testes.md).

## Esqueleto
```ts
import { describe, expect, it } from 'vitest';
import { emailCases } from './account.cases';
import { emailSchema } from './email';

const format = 'Informe um e-mail válido.';

const messages = (typed: unknown) =>
  emailSchema.safeParse(typed).error?.issues.map((issue) => issue.message);

describe('e-mail', () => {
  it.each(emailCases.accepted)('aceita "$typed"', ({ typed, stored }) => {
    expect(emailSchema.parse(typed)).toBe(stored);
  });

  it.each(emailCases.rejected)('recusa "%s"', (typed) => {
    expect(messages(typed)).toEqual([format]);
  });
});
```

## Passos
1. Arquivo ao lado do código, com o mesmo nome e final `.test.ts` ou `.test.tsx`.
2. `describe` com o nome do conceito; frases em português: "aceita", "recusa", "pede".
3. `it.each` para vários valores do mesmo comportamento.
4. Casos compartilhados com o banco vêm de `*.cases.ts`.

## Armadilhas
- Escrever a mensagem esperada no teste, sem importar a constante do código.
- Repetir limites no teste de propósito, em constantes nomeadas, para ele não copiar o que testa.
- Escrever caracteres invisíveis como código (`\u3164`), para o editor não alterá-los.
- Somente dados fictícios (`exemplo.com.br`).
