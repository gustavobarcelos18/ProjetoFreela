// Casos de formato usados no esquema e, na fase 2, no banco (brain/padroes/validacao-e-erros.md).
// O banco guarda `stored`: espaços e apóstrofos já chegam normalizados.
// Os tamanhos são repetidos aqui de propósito, para o teste não copiar o que testa.
// Caracteres invisíveis são escritos como código, para o editor não alterá-los.
const maxNameLength = 120;
const maxEmailLength = 254;
const maxLocalPartLength = 64;
const maxLabelLength = 63;
const tooManyMarks = 5;
const surname = ' Silva';
const domain = '@exemplo.com.br';

// Letra fora do plano básico: conta como um caractere, mas ocupa duas posições em JavaScript.
const rareLetter = '\u{20000}';

const nameWithLength = (length: number, letter = 'a') =>
  letter.repeat(length - surname.length) + surname;

// Endereço no tamanho pedido, com a parte antes do @ e as três primeiras partes do domínio no limite.
const longEmail = (length: number) => {
  const localPart = 'a'.repeat(maxLocalPartLength);
  const label = 'b'.repeat(maxLabelLength);
  const start = `${localPart}@${label}.${label}.`;
  const ending = '.com';
  return start + 'c'.repeat(length - start.length - ending.length) + ending;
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
    unchanged('Ελένη Παππά'),
    unchanged('राम कुमार'),
    unchanged(nameWithLength(maxNameLength)),
    unchanged(nameWithLength(maxNameLength, rareLetter)),
    { typed: '  Ana   Silva  ', stored: 'Ana Silva' },
    { typed: 'Maria D\u2019Ávila', stored: "Maria D'Ávila" },
    { typed: 'Maria D\u02BCÁvila', stored: "Maria D'Ávila" },
    { typed: 'Jose\u0301 Silva', stored: 'José Silva' },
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
    'Ana\u00A0Silva',
    'Ana -',
    "' Silva",
    '--- ---',
    'Ana 😀',
    '<b>Ana</b> Silva',
    // Letras e marcas que não aparecem na tela.
    '\u3164 \u3164',
    '\u115F\u1160 \uFFA0',
    'Ana\uFE0F Silva',
    'Ana\u034F Silva',
    '\u02BC\u02BC \u02BC\u02BC',
    // Marcas empilhadas sobre a mesma letra.
    `Ana${'\u0301'.repeat(tooManyMarks)} Silva`,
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
    'ana',
    'ana@',
    domain,
    'ana@exemplo',
    `ana silva${domain}`,
    `ana@@exemplo.com`,
    'ana@exemplo-.com',
    'ana@-exemplo.com',
    // O sinal Kelvin vira "k" em minúsculas e não pode ser aceito por isso.
    `\u212Aate${domain}`,
    `${'a'.repeat(maxLocalPartLength + 1)}${domain}`,
    `ana@${'b'.repeat(maxLabelLength + 1)}.com`,
    longEmail(maxEmailLength + 1),
  ],
};
