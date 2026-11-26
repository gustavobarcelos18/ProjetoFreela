import { z } from 'zod';

// Maior endereço que o protocolo de e-mail consegue entregar.
const maxLength = 254;

const message = {
  required: 'Informe seu e-mail.',
  format: 'Informe um e-mail válido.',
};

export const emailSchema = z
  .string(message.required)
  .trim()
  .toLowerCase()
  .max(maxLength, { error: message.format, abort: true })
  .pipe(z.email(message.format));
