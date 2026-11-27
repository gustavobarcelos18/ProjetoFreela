# Catálogo de reaproveitamento

Consultar antes de criar qualquer coisa. Registrar só o que existe no código.

| Nome | Tipo | Caminho | O que faz | Importar de | Solução |
|---|---|---|---|---|---|
| `appName` | constante | `shared/core/src/app-info.ts` | Nome do produto em um só lugar | `@app/core` | 0005 |
| Tema visual | tema | `shared/ui/src/theme.css` | Cores, fonte, tamanhos de texto, cantos, sombras, largura da página e estilos base (D62) | `@app/ui/theme.css`, uma vez em cada app | 0021 |
| `motionTokens` | tema | `shared/ui/src/theme.ts` | Duração, distância e curva das animações | uso interno de `shared/ui` (não exportado) | 0005 |
| `SlideUp` | componente | `shared/ui/src/slide-up.tsx` | Faz o conteúdo subir ao aparecer, sem escondê-lo; respeita movimento reduzido | `@app/ui` | 0005 |
| `signUpSchema`, `SignUp` | validação e tipo | `shared/core/src/account/sign-up.ts` | Cadastro: nome, e-mail, senha e declaração de maioridade | `@app/core` | 0009 |
| `fullNameSchema` | validação | `shared/core/src/account/full-name.ts` | Nome e sobrenome, já normalizados (D53) | `@app/core` | 0009 |
| `emailSchema` | validação | `shared/core/src/account/email.ts` | E-mail válido, em minúsculas | `@app/core` | 0009 |
| `passwordSchema` | validação | `shared/core/src/account/password.ts` | 8 caracteres ou mais, até 72 bytes, fora da lista de comuns | `@app/core` | 0009 |
| `brazilianPasswords` | constante | `shared/core/src/account/brazilian-passwords.ts` | Senhas comuns no Brasil que a biblioteca não tem | interno a `shared/core` | 0009 |
| `fullNameCases`, `emailCases` | casos de teste | `shared/core/src/account/account.cases.ts` | Valores aceitos e recusados, para o esquema e o banco | interno a `shared/core` | 0009 |

Tipos: componente, função, hook, constante, tema, tipo, validação, consulta, tabela, política de acesso.
