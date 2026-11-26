# Como é: validação

Referências: `shared/core/src/account/email.ts` (campo), `sign-up.ts` (formulário) e `account.cases.ts` (casos).
Regras: S04, S06 e S07 em [shared](../instrucoes/shared.md).

## Campo
```ts
import { z } from 'zod';

// Motivo do limite.
const maxLength = 254;

const message = {
  required: 'Informe seu e-mail.',
  format: 'Informe um e-mail válido.',
};

export const emailSchema = z
  .string(message.required)
  .trim()
  .min(1, { error: message.required, abort: true })
  .max(maxLength, { error: message.format, abort: true })
  .regex(z.regexes.email, { error: message.format, abort: true });
```
Trecho reduzido: o arquivo de referência tem mais regras.

## Formulário
```ts
export const signUpSchema = z.object({ fullName: fullNameSchema, email: emailSchema });
export type SignUp = z.infer<typeof signUpSchema>;
```

## Passos
1. Um arquivo por campo em `shared/core/src/<assunto>/`, exportando `<campo>Schema`.
2. Limites em constantes no topo; mensagens em português no objeto `message`.
3. `abort: true` nas etapas em sequência, para mostrar uma única mensagem.
4. Casos de formato que o banco vai repetir ficam em `<assunto>.cases.ts`.
5. Exportar no `src/index.ts` e registrar no [catálogo](../catalogo.md) e no README do pacote.

## Armadilhas
- `\p{L}` aceita letras invisíveis: manter os casos recusados.
- Passar para minúsculas só depois de validar: caracteres inválidos viram letras comuns.
- Normalizar antes de validar (`overwrite`) quando o teclado muda o caractere. Senha nunca é alterada.
- Limite de senha é em bytes, não em caracteres (bcrypt considera 72).
- Campo desconhecido é descartado pelo `z.object`: não depender dele.
