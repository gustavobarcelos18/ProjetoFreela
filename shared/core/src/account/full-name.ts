import { z } from 'zod';

const minLength = 3;
const maxLength = 120;

// Pelo menos duas palavras, cada uma começando por letra. Acentos separados contam como letra.
const nameWord = String.raw`\p{L}[\p{L}\p{M}'-]*`;
const firstAndLastName = new RegExp(`^${nameWord}(?: ${nameWord})+$`, 'u');
// Caracteres que não aparecem na tela, ou mais de três marcas sobre a mesma letra.
const hiddenOrStacked = /\p{Default_Ignorable_Code_Point}|\p{M}{4}/u;

// Teclados de celular trocam o apóstrofo pelo tipográfico, e alguns sistemas separam o acento.
function normalize(typed: string): string {
  return typed
    .normalize('NFC')
    .replace(/[\u2019\u02BC]/g, "'")
    .replace(/ {2,}/g, ' ')
    .trim();
}

function isFullName(name: string): boolean {
  return firstAndLastName.test(name) && !hiddenOrStacked.test(name);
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
  .min(1, { error: message.required, abort: true })
  .min(minLength, { error: message.tooShort, abort: true })
  .max(maxLength, { error: message.tooLong, abort: true })
  .refine(isFullName, message.format);
