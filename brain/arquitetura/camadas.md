# Pastas e dependências

## Pastas
```
backend/         banco, políticas de acesso e funções (sem código)
frontend/
  web/           Next.js: landing page, páginas públicas e admin
  mobile/        React + Capacitor: aplicativo
shared/
  core/          tipos e validações
  ui/            componentes e animações usados por site e app
  api/           acesso ao Supabase (a criar)
  features/      telas e fluxos comuns ao site e ao app (a criar)
docs/            histórias e documentação do produto
brain/           memória do projeto
```

## Dependências permitidas
- `frontend/*` pode usar `shared/features`, `shared/ui`, `shared/api` e `shared/core`.
- `shared/features` pode usar `shared/ui`, `shared/api` e `shared/core`.
- `shared/ui` e `shared/api` podem usar `shared/core`.
- `backend` pode usar `shared/core`.
- `shared/core` não depende de React, Supabase, frontend nem backend.
- `shared/ui` não depende do Next.js nem do Supabase.
- `shared/features` não depende do Next.js nem de um app; cada app fornece a navegação.
- Um app não importa de outro app.
- Telas não acessam o Supabase diretamente; passam por `shared/api`.
- GSAP somente em `frontend/web`.

Verificadas por `.dependency-cruiser.cjs`, que hoje analisa somente `frontend` e `shared`. As regras de `backend` e de `shared/features` ainda não são verificadas; as de `shared/features` entram junto com o pacote.
