# Decisões: arquitetura

| ID | Data | Decisão | Motivo | Status |
|---|---|---|---|---|
| D06 | 2026-11-25 | Código aproveitável em Android e iOS | Pedido do usuário | Confirmada |
| D07 | 2026-11-25 | Site em Next.js com Supabase (a parte de Expo foi substituída pela D15) | TypeScript em tudo e site indexável | Confirmada |
| D10 | 2026-11-25 | Pastas `backend/`, `frontend/`, `shared/`, `docs/` | Seguir o exemplo; ajusta a D07 | Confirmada |
| D12 | 2026-11-25 | Site primeiro, app depois | Escolha do usuário | Confirmada |
| D14 | 2026-11-25 | Animações com Motion (interface) e GSAP (rolagem na landing page) | Landing page chamativa sem pesar o restante do site | Confirmada |
| D15 | 2026-11-25 | App com Capacitor, reaproveitando componentes e animações em `shared/ui`; revê o app da D07 | Exigência de que a stack das animações sirva para celular | Confirmada |
| D32 | 2026-11-26 | Regras de acesso e visibilidade garantidas no banco; `shared/core` valida dados; funções de servidor para integrações | Site e app usam o mesmo backend | Confirmada |
| D33 | 2026-11-26 | Telas comuns ao site e ao app em `shared/features`, com navegação definida por cada app | Evitar telas duplicadas | Confirmada |
| D34 | 2026-11-26 | Tailwind, React Hook Form com Zod e TanStack Query | Padrão único de interface e dados | Confirmada |
| D35 | 2026-11-26 | Endereços `/mg/cidade/profissao` e `/profissional/nome` | Aparecer no Google | Confirmada |
| D36 | 2026-11-26 | Ambientes local, homologação e produção, com Supabase em São Paulo | Testar sem afetar usuários | Confirmada |
| D43 | 2026-11-26 | Sessão do site em cookies, com a integração do Supabase para Next.js | Páginas protegidas no servidor | Confirmada |
| D44 | 2026-11-26 | Formato único de erro em `shared/api`, com mensagens em português | Telas consistentes | Confirmada |
| D45 | 2026-11-26 | Todo campo é validado na tela e no servidor, com o banco como última barreira; ajusta a D32 | O site e o app acessam o Supabase direto, e a tela pode ser contornada | Confirmada |
| D69 | 2026-11-27 | Aprovado o modelo de dados da história 0001 (`docs/modelo-de-dados.md`) | Escolha do usuário | Confirmada |
