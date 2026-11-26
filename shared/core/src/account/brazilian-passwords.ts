// Senhas comuns no Brasil, com 8 caracteres ou mais, que não estão na lista da biblioteca (D55).
// Escritas em minúsculas e escolhidas à mão: acrescente aqui e em um caso de teste.
export const brazilianPasswords: readonly string[] = [
  // Padrões de troca e de acesso
  ...['mudar123', 'mudar1234', 'mudar@123', 'mudar2026', 'trocar123', 'trocar@123'],
  ...['senha1234', 'senha12345', 'senha123456', 'senha@123', 'senha@1234', 'senha2026'],
  ...['minhasenha1', 'minhasenha123', 'novasenha', 'novasenha123', 'acesso123', 'entrar123'],
  ...['teste123', 'teste1234', 'teste@123', 'admin@123', 'bemvindo', 'bemvindo1', 'bemvindo123'],
  // País e região
  ...['brasil123', 'brasil1234', 'brasil@123', 'brasil2025', 'brasil2026', 'brasil2027'],
  ...['minasgerais', 'minas123', 'belohorizonte'],
  // Fé, família e afeto
  ...['jesus1234', 'jesus@123', 'jesuscristo', 'jesusteama', 'deusefiel', 'deuseamor'],
  ...['deusnocomando', 'deus1234', 'deus@123', 'familia123', 'minhafamilia', 'felicidade1'],
  ...['saudade123', 'esperanca', 'amor1234', 'amor@123', 'amoramor', 'amorzinho', 'meuamor123'],
  ...['teamo123', 'teamomuito', 'euteamo123'],
  // Nomes
  ...['princesa123', 'gabriel123', 'matheus123', 'joao1234'],
  // Times de futebol
  ...['corinthians', 'corinthians1', 'corinthians123', 'timao1910', 'flamengo123', 'flamengo10'],
  ...['mengao123', 'palmeiras1', 'palmeiras123', 'saopaulo123', 'santos123', 'vasco123'],
  ...['cruzeiro123', 'atletico123', 'galo1908', 'galodoido', 'gremio123', 'internacional'],
  ...['fluminense'],
  // Sequências
  ...['abcdefgh', 'aaaaaaaa', '12341234', '87654321', 'qwe12345'],
];
