import { describe, expect, it } from 'vitest';
import { fullNameCases } from './account.cases';
import { fullNameSchema } from './full-name';

describe('nome completo', () => {
  it.each(fullNameCases.accepted)('aceita "$typed"', ({ typed, stored }) => {
    expect(fullNameSchema.parse(typed)).toBe(stored);
  });

  it.each(fullNameCases.rejected)('recusa "%s"', (typed) => {
    expect(fullNameSchema.safeParse(typed).success).toBe(false);
  });

  it.each([undefined, null, ['Ana', 'Silva']])('recusa o que não é texto: %s', (typed) => {
    expect(fullNameSchema.safeParse(typed).error?.issues[0]?.message).toBe('Informe seu nome.');
  });

  it('mostra uma única mensagem por vez', () => {
    const messages = fullNameSchema.safeParse('1').error?.issues.map((issue) => issue.message);

    expect(messages).toEqual(['O nome precisa ter pelo menos 3 caracteres.']);
  });
});
