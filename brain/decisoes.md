# Decisões

Não apagar decisões antigas. Se mudar, marcar como "substituída por Dxx".

| ID | Data | Decisão | Motivo | Status |
|---|---|---|---|---|
| D01 | 2026-11-25 | Modelo de vitrine | Mais simples que pedido de orçamento | Confirmada |
| D02 | 2026-11-25 | Lançamento em Minas Gerais | Região do usuário | Confirmada |
| D03 | 2026-11-25 | Grátis no início, assinatura depois | Atrair os primeiros cadastros | Confirmada |
| D04 | 2026-11-25 | Verificação de documento | Confiança | Confirmada |
| D05 | 2026-11-25 | Sistema de incentivos para clientes e profissionais | Engajamento | Confirmada (formato em aberto) |
| D06 | 2026-11-25 | Código aproveitável em Android e iOS | Pedido do usuário | Confirmada |
| D07 | 2026-11-25 | Site em Next.js com Supabase (a parte de Expo foi substituída pela D15) | TypeScript em tudo e site indexável | Confirmada |
| D08 | 2026-11-25 | Brain com registro de pedidos e soluções | Reaproveitar e economizar tokens | Confirmada |
| D09 | 2026-11-25 | Agentes e instruções por área, com atalhos para Copilot e Claude Code | Exemplo enviado pelo usuário; conteúdo sem duplicação | Substituída por D11 |
| D10 | 2026-11-25 | Pastas `backend/`, `frontend/`, `shared/`, `docs/` | Seguir o exemplo; ajusta a D07 | Confirmada |
| D11 | 2026-11-25 | Ferramentas: Claude Code e Codex; regras em `AGENTS.md`; Copilot removido | Ferramentas do usuário | Confirmada |
| D12 | 2026-11-25 | Site primeiro, app depois | Escolha do usuário | Confirmada |
| D13 | 2026-11-25 | Verificação obrigatória e adaptada à profissão | Confiança | Confirmada (tabela por profissão a validar antes do lançamento) |
| D14 | 2026-11-25 | Animações com Motion (interface) e GSAP (rolagem na landing page) | Landing page chamativa sem pesar o restante do site | Confirmada |
| D15 | 2026-11-25 | App com Capacitor, reaproveitando componentes e animações em `shared/ui`; revê o app da D07 | Exigência de que a stack das animações sirva para celular | Confirmada |
| D16 | 2026-11-26 | Lançamento em todas as cidades de Minas Gerais; complementa a D02 | Escolha do usuário | Confirmada |
| D17 | 2026-11-26 | A mesma conta alterna entre cliente e profissional | Escolha do usuário | Confirmada |
| D18 | 2026-11-26 | CPF coletado uma única vez por conta, de clientes e profissionais | Consequência da D17 | Confirmada (validar com o jurídico) |
| D19 | 2026-11-26 | Playwright nos testes dos fluxos principais, economizando tokens | Escolha do usuário, com ressalva | Confirmada (regras em `padroes.md`) |
| D20 | 2026-11-26 | Busca sem conta; contato pelo WhatsApp exige login | Menos barreira para buscar e registro do contato | Confirmada |
| D21 | 2026-11-26 | CPF pedido no primeiro contato ou ao ativar o perfil profissional, o que vier primeiro | Não travar o cadastro | Confirmada |
| D22 | 2026-11-26 | Avaliações somente de clientes cadastrados que registraram contato; uma por cliente e profissional, com resposta, denúncia e moderação | Confiança | Confirmada |
| D23 | 2026-11-26 | Entrada com e-mail ou Google; SMS depois; avaliar login da Apple antes do app iOS | Custo e regras da loja | Confirmada |
| D24 | 2026-11-26 | Escopo do MVP de `projeto.md`, com os incentivos selo de verificado e "fundador" | Tamanho adequado a uma pessoa | Confirmada |
| D25 | 2026-11-26 | Glossário em vigor | Um nome por conceito | Confirmada |
| D26 | 2026-11-26 | Profissional é pessoa física maior de 18 anos; empresas depois | Simplificar o início | Confirmada |
| D27 | 2026-11-26 | Poucas categorias no início; serviços em lista padronizada por profissão, editável pelo admin, com descrição livre | Busca consistente | Confirmada (lista em aberto) |
| D28 | 2026-11-26 | Municípios do IBGE, modelo para o Brasil e liberação só em Minas Gerais | Crescer sem refazer o banco | Confirmada |
| D29 | 2026-11-26 | Verificação guarda número e estado do registro, histórico das análises e avisa antes do vencimento | Rastreabilidade | Confirmada |
| D30 | 2026-11-26 | Busca ordenada por nota, perfil completo e rodízio | Dar espaço a novos profissionais | Confirmada |
| D31 | 2026-11-26 | Telefone liberado somente pelo botão de contato | Dificultar cópia em massa | Confirmada |
| D32 | 2026-11-26 | Regras de acesso e visibilidade garantidas no banco; `shared/core` valida dados; funções de servidor para integrações | Site e app usam o mesmo backend | Confirmada |
| D33 | 2026-11-26 | Telas comuns ao site e ao app em `shared/features`, com navegação definida por cada app | Evitar telas duplicadas | Confirmada |
| D34 | 2026-11-26 | Tailwind, React Hook Form com Zod e TanStack Query | Padrão único de interface e dados | Confirmada |
| D35 | 2026-11-26 | Endereços `/mg/cidade/profissao` e `/profissional/nome` | Aparecer no Google | Confirmada |
| D36 | 2026-11-26 | Ambientes local, homologação e produção, com Supabase em São Paulo | Testar sem afetar usuários | Confirmada |
| D37 | 2026-11-26 | Repositório privado no GitHub, com Actions rodando `check` e migrações | Integração contínua | Confirmada (repositório ainda não criado) |
| D38 | 2026-11-26 | Testes: Vitest nas regras, testes de política no banco e Playwright | Cobrir regra e acesso indevido | Confirmada |
| D39 | 2026-11-26 | Cadastro com nome, e-mail e senha de pelo menos 8 caracteres, com confirmação de e-mail, declaração de 18 anos ou mais, limite de tentativas e recusa de senhas comuns | Equilíbrio entre segurança e atrito | Confirmada |
| D40 | 2026-11-26 | Conta ativa, suspensa ou excluída; só o admin suspende | Moderação | Confirmada |
| D41 | 2026-11-26 | Papel de administrador em tabela própria, alterado só no servidor; segundo fator obrigatório antes de o painel ir ao ar | Evitar elevação de privilégio | Confirmada |
| D42 | 2026-11-26 | O banco permite apagar ou anonimizar a conta desde o início; a tela vem depois | LGPD | Confirmada |
| D43 | 2026-11-26 | Sessão do site em cookies, com a integração do Supabase para Next.js | Páginas protegidas no servidor | Confirmada |
| D44 | 2026-11-26 | Formato único de erro em `shared/api`, com mensagens em português | Telas consistentes | Confirmada |
| D45 | 2026-11-26 | Todo campo é validado na tela e no servidor, com o banco como última barreira; ajusta a D32 | O site e o app acessam o Supabase direto, e a tela pode ser contornada | Confirmada |
| D46 | 2026-11-26 | Começar com e-mail e senha; Google em fase posterior; ajusta a ordem da D23 | Não depender de credenciais externas | Confirmada |
| D47 | 2026-11-26 | Trabalho em fases, um commit por passo e PR ao fim de cada fase; GitHub Actions com verificações e SonarQube desde o início; complementa a D37 | Pedido do usuário | Confirmada |
| D48 | 2026-11-26 | O profissional delimita a área de atendimento, independente da cidade onde mora | Atender cidades vizinhas | Confirmada |
| D49 | 2026-11-26 | Documentos analisados primeiro por automação ou IA; em caso de dúvida, por um admin; ajusta a D13 e a D29 | Reduzir trabalho manual | Confirmada (ferramenta em aberto) |
