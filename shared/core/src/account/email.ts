import { z } from 'zod';

// Limites do protocolo de e-mail: o endereço, a parte antes do @ e cada parte do domínio.
const maxLength = 254;
const maxLocalPartLength = 64;
const maxLabelLength = 63;

const message = {
  required: 'Informe seu e-mail.',
  format: 'Informe um e-mail válido.',
};

function fitsProtocol(address: string): boolean {
  const [localPart = '', domain = ''] = address.split('@');
  const labels = domain.split('.');
  return (
    localPart.length <= maxLocalPartLength &&
    labels.every((label) => label.length <= maxLabelLength && !label.endsWith('-'))
  );
}

export const emailSchema = z
  .string(message.required)
  .trim()
  .min(1, { error: message.required, abort: true })
  .max(maxLength, { error: message.format, abort: true })
  .regex(z.regexes.email, { error: message.format, abort: true })
  .refine(fitsProtocol, message.format)
  // Só depois de validar: alguns caracteres inválidos viram letras comuns em minúsculas.
  .toLowerCase();
