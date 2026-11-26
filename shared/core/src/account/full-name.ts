import { z } from 'zod';

const minLength = 3;
const maxLength = 120;

// Pelo menos duas palavras, cada uma começando por letra. Acentos separados contam como letra.
const nameWord = String.raw`\p{L}[\p{L}\p{M}'-]*`;
const firstAndLastName = new RegExp(`^${nameWord}(?: ${nameWord})+$`, 'u');

// Teclados de celular trocam o apóstrofo pelo tipográfico, e alguns sistemas separam o acento.
function normalize(typed: string): string {
  return typed.normalize('NFC').replaceAll('’', "'").replace(/ {2,}/g, ' ').trim();
}

const message = {
  required: 'Informe seu nome.',
  tooShort: `O nome precisa ter pelo menos ${String(minLength)} caracteres.`,
  tooLong: `O nome pode ter no máximo ${String(maxLength)} caracteres.`,
  format: 'Informe nome e sobrenome, usando somente letras, espaço, hífen e apóstrofo.',
};

export const fullNameSchema = z
  .string(message.required)
  .overwrite(normalize)
  .min(minLength, { error: message.tooShort, abort: true })
  .max(maxLength, { error: message.tooLong, abort: true })
  .regex(firstAndLastName, message.format);
