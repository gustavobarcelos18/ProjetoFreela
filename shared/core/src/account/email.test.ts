import { describe, expect, it } from 'vitest';
import { emailCases } from './account.cases';
import { emailSchema } from './email';

const required = 'Informe seu e-mail.';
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

  it.each([undefined, '', '   '])('pede o e-mail quando recebe %j', (typed) => {
    expect(messages(typed)).toEqual([required]);
  });
});
