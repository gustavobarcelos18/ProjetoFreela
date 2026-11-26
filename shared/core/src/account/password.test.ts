import { describe, expect, it } from 'vitest';
import { passwordSchema } from './password';

const maxBytes = 72;
const bytesPerAccent = 2;
const tooShort = 'A senha precisa ter pelo menos 8 caracteres.';
const tooLong = 'A senha é longa demais. Use uma senha menor.';
const common = 'Essa senha é muito comum. Escolha outra.';

const firstMessage = (typed: unknown) => passwordSchema.safeParse(typed).error?.issues[0]?.message;

describe('senha', () => {
  it.each([
    'cafe-Azul',
    'k7#Vq2!m',
    'uma frase longa com espaços',
    '  com espaços nas pontas  ',
    'x'.repeat(maxBytes),
  ])('aceita "%s" sem alterar', (typed) => {
    expect(passwordSchema.parse(typed)).toBe(typed);
  });

  it.each(['', 'k7#Vq2!', '😀😀😀😀'])('recusa "%s" por ter menos de 8 caracteres', (typed) => {
    expect(firstMessage(typed)).toBe(tooShort);
  });

  it.each(['x'.repeat(maxBytes + 1), 'ç'.repeat(maxBytes / bytesPerAccent + 1)])(
    'recusa "%s" por passar de 72 bytes',
    (typed) => {
      expect(firstMessage(typed)).toBe(tooLong);
    },
  );

  it.each(['12345678', 'password', 'PassWord', 'qwerty123', '11111111', 'senha123'])(
    'recusa a senha comum "%s"',
    (typed) => {
      expect(firstMessage(typed)).toBe(common);
    },
  );

  it('recusa o que não é texto', () => {
    expect(firstMessage(undefined)).toBe('Informe uma senha.');
  });
});
