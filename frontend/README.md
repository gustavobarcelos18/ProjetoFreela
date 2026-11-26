# Frontend

Site e aplicativo. Regras da área: [instruções de frontend](../brain/instrucoes/frontend.md).

| Pasta | Pacote | Conteúdo |
|---|---|---|
| [web/](web/README.md) | `@app/web` | Site público e painel de administração (Next.js) |
| [mobile/](mobile/README.md) | `@app/mobile` | Aplicativo Android e iOS (React, Vite e Capacitor) |

- O site vem primeiro, o app depois (D12).
- Um app não importa de outro app.
- O que serve aos dois fica em `shared/`.
- Dependências permitidas: [camadas](../brain/arquitetura/camadas.md).
