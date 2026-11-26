import { dictionary } from '@zxcvbn-ts/language-common';
import { z } from 'zod';
import { brazilianPasswords } from './brazilian-passwords';

const minLength = 8;
// O Supabase Auth guarda a senha com bcrypt, que só considera os primeiros 72 bytes.
const maxBytes = 72;

// As duas listas são em minúsculas.
const commonPasswords = new Set([...dictionary['passwords-common'], ...brazilianPasswords]);
const encoder = new TextEncoder();

const message = {
  required: 'Informe uma senha.',
  tooShort: `A senha precisa ter pelo menos ${String(minLength)} caracteres.`,
  tooLong: 'A senha é longa demais. Use uma senha menor.',
  common: 'Essa senha é muito comum. Escolha outra.',
};

// A senha não é aparada nem alterada: vale exatamente o que foi digitado.
export const passwordSchema = z
  .string(message.required)
  .min(1, { error: message.required, abort: true })
  .refine((typed) => Array.from(typed).length >= minLength, {
    error: message.tooShort,
    abort: true,
  })
  .refine((typed) => encoder.encode(typed).length <= maxBytes, {
    error: message.tooLong,
    abort: true,
  })
  .refine((typed) => !commonPasswords.has(typed.toLowerCase()), message.common);
