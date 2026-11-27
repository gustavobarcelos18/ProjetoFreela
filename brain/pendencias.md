# Pendências

## Próximas
- [x] PR da fase 1 e de `chore/agentes-e-brain` na `main`
- [x] Abrir e mesclar o PR de `docs/demo-visual`
- [ ] Conferir o resultado da integração contínua no GitHub
- [ ] Configurar o SonarQube Cloud (`docs/integracao-continua.md`)
- [x] Aprovar o modelo de dados (D69)
- [ ] Instalar Docker no computador de casa, antes da fase 2
- [ ] Criar as credenciais de login com Google, antes da fase 5 (pede confirmação: recurso externo)
- [ ] Criar os projetos no Supabase para homologação e produção (pede confirmação: recurso externo)

## Cadastro (levantadas na fase 1)
- [ ] Fase 2: o banco repetir a regra do nome (normalização, apóstrofos, caracteres invisíveis e limite de marcas) e os limites de cada parte do e-mail; o PostgreSQL não tem equivalente direto para parte disso
- [ ] Fase 2: recusar senha comum, senha curta e e-mail inválido no servidor, mesmo com o Supabase Auth chamado direto (conferir como o Auth conta o tamanho)
- [ ] Fase 2: recusar senha formada só por espaços (D67); hoje é aceita
- [ ] Fase 2: restringir o nome ao alfabeto latino (D68), o que também fecha o caso de um preenchedor invisível raro (U+16FE4)
- [ ] Fase 3: a lista de senhas acrescenta cerca de 200 KB comprimidos ao download de quem usar o cadastro

## Agentes e brain (D56 a D60)
- [ ] Conferir quais regras de `brain/instrucoes/` devem reprovar a revisão
- [ ] Testar o fluxo completo em uma história
- [ ] Criar um hook que bloqueie a edição de `.env` e de migração aplicada (hoje é só regra escrita)
- [ ] Verificar automaticamente os links e os caminhos citados no brain
- [ ] Criar os `como-e` de migração, política de acesso, função e tela junto com o primeiro código de cada um

## Produto
- [ ] Busca: em discussão (`docs/busca.md`)
- [ ] Lista de categorias, profissões e serviços iniciais
- [ ] Localização: haverá bairro? E atendimento online?
- [ ] Verificação por automação ou IA: ferramenta, custo, dados enviados a terceiros e se a recusa também passa por um admin
- [ ] Telefone: confirmar a posse por código (SMS ou WhatsApp) ou validar só o formato
- [ ] Administração: quem analisa os casos em dúvida e quantos níveis de acesso
- [ ] Antecedência do aviso de vencimento
- [ ] "Fundador": quantos profissionais e quantos meses
- [ ] Definir o orçamento com um familiar
- [ ] Valor e benefícios da assinatura

## Antes de ter usuários reais
Adiado pelo usuário. Até lá, somente dados fictícios.
- [ ] Jurídico (obrigatório antes de coletar dados e documentos reais, inclusive CPF)
- [ ] Hospedagem do site (o plano grátis da Vercel não permite uso comercial)
- [ ] Envio de e-mail, monitoramento de erros e canal de suporte
- [ ] Backup: perda aceitável, tempo de retorno e teste de restauração
- [ ] Recusa de senhas vazadas no servidor (conferir o plano do Supabase)
- [ ] Metas de acessibilidade (sugestão: WCAG 2.2 AA) e de desempenho (Core Web Vitals)
- [ ] Métricas de sucesso e consentimento de cookies

## Técnicas
- [ ] Ferramenta dos testes de política no banco
- [ ] Atualização automática de dependências
- [ ] Antes da fase 3: medir a cobertura fora de `shared/core`, com a meta de 100% (D59); no SonarQube, o código novo contaria como sem testes
- [ ] O título em `frontend/mobile/index.html` repete o nome do produto, fora de `appName`
- [ ] Verificar as dependências de `backend` no dependency-cruiser quando houver código

## Antes da landing page
- [ ] Nome, domínio e logo (cores decididas na D62)
- [x] Referências de visual (`docs/design/README.md`)
- [x] Aprovar a direção visual (D62, `docs/design/README.md`)
- [x] Cores: azul atual e faixa de convite (D63)
- [x] Abertura do início: Editorial (D64)
- [x] Área de busca e de cidade: Linhas (D65)
- [ ] Escolher os lugares das frases (o painel de opções saiu do demo; `docs/design/README.md`)
- [ ] Imagem ilustrativa na abertura: mostrar no demo as opções de posição e tipo (imagem gerada por IA)
- [ ] Depois dos lugares, escrever as frases, uma tela por vez, começando pelo início
- [x] Levar os valores do visual aprovado ao tema de `shared/ui` (0021)
- [ ] Contraste abaixo de 4,5 (WCAG AA) em cores aprovadas: texto branco no azul com o ponteiro em cima (4,32) e nas iniciais sobre o topo do avatar (3,26). Decidido escurecer as duas; falta escolher os tons no demo
- [ ] Conseguir fotos de uso permitido para o demo (`docs/design/fotos/README.md`)

## Antes do app
- [ ] `appId` definitivo
- [ ] Android Studio instalado
- [ ] Como compilar para iOS (Mac ou serviço na nuvem)
- [ ] Login da Apple

## Custos a prever (conferir valores atuais)
- Conta de desenvolvedor Apple (anual) e Google Play (taxa única)
- Hospedagem e Supabase em plano pago ao ir para produção
- Serviço de compilação para iOS, se não houver Mac
- Domínio
- Análise de documentos por automação ou IA
- Consulta paga, se for preciso confirmar a titularidade do CPF
