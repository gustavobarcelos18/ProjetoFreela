import { describe, expect, it } from 'vitest';
import { brazilianPasswords } from './brazilian-passwords';
import { passwordSchema } from './password';

const minLength = 8;

describe('senhas comuns no Brasil', () => {
  it.each(brazilianPasswords)('recusa "%s", também em maiúsculas', (typed) => {
    expect(passwordSchema.safeParse(typed).success).toBe(false);
    expect(passwordSchema.safeParse(typed.toUpperCase()).success).toBe(false);
  });

  it('só tem entradas que a comparação alcança', () => {
    const unreachable = brazilianPasswords.filter(
      (password) => password.length < minLength || password !== password.toLowerCase(),
    );

    expect(unreachable).toEqual([]);
  });

  it('não repete entradas', () => {
    expect(new Set(brazilianPasswords).size).toBe(brazilianPasswords.length);
  });
});
