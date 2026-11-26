import { describe, expect, it } from 'vitest';
import { fullNameCases } from './account.cases';
import { fullNameSchema } from './full-name';

const farTooLong = 200;
const required = 'Informe seu nome.';
const tooShort = 'O nome precisa ter pelo menos 3 caracteres.';
const tooLong = 'O nome pode ter no máximo 120 caracteres.';
const format = 'Informe nome e sobrenome, usando somente letras, espaço, hífen e apóstrofo.';

const messages = (typed: unknown) =>
  fullNameSchema.safeParse(typed).error?.issues.map((issue) => issue.message);

describe('nome completo', () => {
  it.each(fullNameCases.accepted)('aceita "$typed"', ({ typed, stored }) => {
    expect(fullNameSchema.parse(typed)).toBe(stored);
  });

  it.each(fullNameCases.rejected)('recusa "%s"', (typed) => {
    expect(fullNameSchema.safeParse(typed).success).toBe(false);
  });

  it.each([undefined, null, { first: 'Ana' }, '', '   '])(
    'pede o nome quando recebe %j',
    (typed) => {
      expect(messages(typed)).toEqual([required]);
    },
  );

  it.each([
    ['1', tooShort],
    [`${'a'.repeat(farTooLong)} Silva`, tooLong],
    ['Ana', format],
    ['\u3164 \u3164', format],
  ])('mostra uma única mensagem para "%s"', (typed, message) => {
    expect(messages(typed)).toEqual([message]);
  });
});
