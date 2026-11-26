import { describe, expect, it } from 'vitest';
import { passwordSchema } from './password';

const maxBytes = 72;
const bytesPerAccent = 2;
const required = 'Informe uma senha.';
const tooShort = 'A senha precisa ter pelo menos 8 caracteres.';
const tooLong = 'A senha é longa demais. Use uma senha menor.';
const common = 'Essa senha é muito comum. Escolha outra.';

const messages = (typed: unknown) =>
  passwordSchema.safeParse(typed).error?.issues.map((issue) => issue.message);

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

  // "123456" também está na lista de comuns: só a primeira falha é mostrada.
  it.each(['123456', 'k7#Vq2!', '😀😀😀😀'])(
    'recusa "%s" por ter menos de 8 caracteres',
    (typed) => {
      expect(messages(typed)).toEqual([tooShort]);
    },
  );

  it.each(['x'.repeat(maxBytes + 1), 'ç'.repeat(maxBytes / bytesPerAccent + 1)])(
    'recusa "%s" por passar de 72 bytes',
    (typed) => {
      expect(messages(typed)).toEqual([tooLong]);
    },
  );

  it.each(['12345678', 'password', 'PassWord', 'qwerty123', '11111111', 'senha123'])(
    'recusa a senha comum "%s"',
    (typed) => {
      expect(messages(typed)).toEqual([common]);
    },
  );

  // Não estão na lista da biblioteca e passavam antes do complemento brasileiro.
  it.each(['senha1234', 'Mudar123', 'brasil123', 'Corinthians', 'jesuscristo', '87654321'])(
    'recusa a senha comum no Brasil "%s"',
    (typed) => {
      expect(messages(typed)).toEqual([common]);
    },
  );

  it.each([undefined, ''])('pede a senha quando recebe %j', (typed) => {
    expect(messages(typed)).toEqual([required]);
  });
});
