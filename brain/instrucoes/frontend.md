# Instruções de frontend

Valem para `frontend/` e para as telas e componentes de `shared/`.

## Regras [B]
Violar uma delas reprova a revisão.

| Nº | Regra | Fonte | Quem verifica |
|---|---|---|---|
| F01 | Telas não acessam o Supabase diretamente: usar `shared/api` | camadas | dependency-cruiser |
| F02 | Validação fica em `shared/core`; acesso e visibilidade são garantidos no banco | D32 | revisor |
| F03 | Todo campo restringe a digitação ao tipo esperado e mostra o erro junto dele | D45 | testes e revisor |
| F04 | Tela usada pelo site e pelo app fica em `shared/features`, com a navegação fornecida pelo app | D33 | revisor |
| F05 | Um app não importa de outro app | camadas | dependency-cruiser |
| F06 | Procurar componente existente antes de criar | código | jscpd e revisor |
| F07 | Cores, espaçamentos, fontes, durações e curvas vêm de um tema único | frontend, D14 | revisor |
| F08 | Toda tela trata carregando, vazio, erro e sucesso | frontend | testes e revisor |
| F09 | Rótulos, contraste, uso pelo teclado e área de toque adequada | história 0001 | revisor |
| F10 | Nunca usar Motion e GSAP no mesmo elemento; GSAP somente na landing page e carregado só nela | D14 | dependency-cruiser (só a pasta) e revisor |
| F11 | Respeitar `prefers-reduced-motion`; título, texto e botão principal visíveis sem esperar a animação | D14 | revisor |

## Orientações
Não reprovam sozinhas; o revisor as aponta como sugestão.
- Estilos com Tailwind, formulários com React Hook Form e Zod, dados com TanStack Query (D34). Instalar quando houver código que use.
- Layout pensado primeiro para o celular.
- Hover, foco e transições simples: CSS. Entrada, saída, listas e gestos: Motion. Sequências ligadas à rolagem: GSAP.
- Animações repetidas viram componente reutilizável.
- Animar `transform` e `opacity`; evitar largura, altura e posição.
- Testar em celular intermediário antes de aprovar.

## Como é
Ver [como-e.md](../como-e.md): validação, teste e componente.

## Onde ler
- Camadas: [camadas](../arquitetura/camadas.md)
- Limites de código e nomes: [código](../padroes/codigo.md)
- Validação e erros: [validação e erros](../padroes/validacao-e-erros.md)
- App: [app](../arquitetura/app.md)
