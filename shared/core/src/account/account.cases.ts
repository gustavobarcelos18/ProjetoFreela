// Casos de formato usados no esquema e, na fase 2, no banco (brain/padroes/validacao-e-erros.md).
// Os tamanhos são repetidos aqui de propósito, para o teste não copiar o que testa.
const maxNameLength = 120;
const maxEmailLength = 254;
const surname = ' Silva';
const maxLabelLength = 60;
const domain = '@exemplo.com.br';

const nameWithLength = (length: number) => 'a'.repeat(length - surname.length) + surname;

// Domínio com partes de até 63 caracteres, como o protocolo exige.
const longEmail = (length: number) => {
  const label = 'b'.repeat(maxLabelLength);
  const ending = `@${label}.${label}.${label}.com`;
  return 'a'.repeat(length - ending.length) + ending;
};

interface Accepted {
  typed: string;
  // Valor que deve ser gravado.
  stored: string;
}

const unchanged = (typed: string): Accepted => ({ typed, stored: typed });

export const fullNameCases: { accepted: Accepted[]; rejected: string[] } = {
  accepted: [
    unchanged('Ana Silva'),
    unchanged('A B'),
    unchanged('João da Conceição'),
    unchanged("Maria D'Ávila"),
    unchanged('Pedro Sant-Anna'),
    unchanged(nameWithLength(maxNameLength)),
    { typed: '  Ana   Silva  ', stored: 'Ana Silva' },
    { typed: 'Maria D’Ávila', stored: "Maria D'Ávila" },
    { typed: 'José Silva', stored: 'José Silva' },
  ],
  rejected: [
    '',
    '   ',
    'Al',
    'Ana',
    'Ana S1lva',
    'Ana Silva Jr.',
    'Ana_Silva Souza',
    'Ana\tSilva',
    'Ana\nSilva',
    'Ana -',
    "' Silva",
    '--- ---',
    'Ana 😀',
    '<b>Ana</b> Silva',
    nameWithLength(maxNameLength + 1),
  ],
};

export const emailCases: { accepted: Accepted[]; rejected: string[] } = {
  accepted: [
    unchanged(`ana${domain}`),
    unchanged(`ana.silva+teste${domain}`),
    unchanged(longEmail(maxEmailLength)),
    { typed: `  Ana${domain.toUpperCase()}  `, stored: `ana${domain}` },
  ],
  rejected: [
    '',
    'ana',
    'ana@',
    domain,
    'ana@exemplo',
    `ana silva${domain}`,
    `ana@@exemplo.com`,
    longEmail(maxEmailLength + 1),
  ],
};
