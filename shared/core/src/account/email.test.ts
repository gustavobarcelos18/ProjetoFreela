import { describe, expect, it } from 'vitest';
import { emailCases } from './account.cases';
import { emailSchema } from './email';

describe('e-mail', () => {
  it.each(emailCases.accepted)('aceita "$typed"', ({ typed, stored }) => {
    expect(emailSchema.parse(typed)).toBe(stored);
  });

  it.each(emailCases.rejected)('recusa "%s"', (typed) => {
    const messages = emailSchema.safeParse(typed).error?.issues.map((issue) => issue.message);

    expect(messages).toEqual(['Informe um e-mail válido.']);
  });

  it('recusa o que não é texto', () => {
    expect(emailSchema.safeParse(undefined).success).toBe(false);
  });
});
