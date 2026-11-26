# Instruções de frontend

- Telas não acessam o Supabase diretamente: usar `shared/api`.
- Validação fica em `shared/core`; acesso e visibilidade são garantidos no banco (D32).
- Todo campo restringe a digitação ao tipo esperado e mostra o erro junto dele (D45).
- Tela usada pelo site e pelo app fica em `shared/features`, com a navegação fornecida pelo app (D33).
- Estilos com Tailwind, formulários com React Hook Form e Zod, dados com TanStack Query (D34).
- Procurar componente existente antes de criar.
- Cores, espaçamentos e fontes vêm de um tema único.
- Toda tela trata carregando, vazio, erro e sucesso.
- Acessibilidade: rótulos, contraste e área de toque adequada.
- Layout pensado primeiro para o celular.

## Animações (D14)
- Hover, foco e transições simples: CSS.
- Entrada, saída, listas e gestos: Motion.
- Sequências ligadas à rolagem: GSAP, somente na landing page e carregado só nela.
- Nunca usar Motion e GSAP no mesmo elemento.
- Durações e curvas vêm do tema; animações repetidas viram componente reutilizável.
- Respeitar `prefers-reduced-motion`.
- Animar `transform` e `opacity`; evitar largura, altura e posição.
- Título, texto e botão principal visíveis sem esperar a animação.
- Testar em celular intermediário antes de aprovar.

## Onde ler
- Camadas: `brain/arquitetura/camadas.md`
- Limites de código e nomes: `brain/padroes/codigo.md`
- Validação e erros: `brain/padroes/validacao-e-erros.md`
- App: `brain/arquitetura/app.md`
