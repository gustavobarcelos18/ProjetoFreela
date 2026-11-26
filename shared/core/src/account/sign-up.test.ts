import { describe, expect, it } from 'vitest';
import { signUpSchema } from './sign-up';

// Dados fictícios.
const filled = {
  fullName: 'Ana Silva',
  email: 'ana@exemplo.com.br',
  password: 'cafe-Azul',
  hasDeclaredAdulthood: true,
};

const rejectedFields = (form: object) =>
  signUpSchema.safeParse(form).error?.issues.map((issue) => issue.path.join('.'));

describe('cadastro', () => {
  it('aceita nome, e-mail, senha e declaração de maioridade', () => {
    expect(signUpSchema.parse(filled)).toEqual(filled);
  });

  it('aponta todos os campos de um formulário vazio', () => {
    expect(rejectedFields({})).toEqual(Object.keys(filled));
  });

  it.each([false, 'true', 1, undefined])('recusa a declaração de maioridade %s', (declared) => {
    const result = signUpSchema.safeParse({ ...filled, hasDeclaredAdulthood: declared });

    expect(result.error?.issues[0]?.message).toBe(
      'É preciso declarar que você tem 18 anos ou mais.',
    );
  });

  it.each([
    ['fullName', 'Ana'],
    ['email', 'ana'],
    ['password', '12345678'],
  ])('recusa o cadastro com %s inválido', (field, typed) => {
    expect(rejectedFields({ ...filled, [field]: typed })).toEqual([field]);
  });

  it('não pede CPF e descarta campos desconhecidos', () => {
    const result = signUpSchema.parse({ ...filled, cpf: '00000000000', role: 'admin' });

    expect(result).toEqual(filled);
  });
});
