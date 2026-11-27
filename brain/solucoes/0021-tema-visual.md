# 0021: tema visual em shared/ui

- Data: 2026-11-27
- Tags: tema, Tailwind, cores, fontes, Inter, design, shared/ui, F07
- Status: concluída

## Pedido
Enquanto a fase 2 espera o Docker, levar o visual aprovado (D62) ao tema de `shared/ui`.

## Solução
- Tema do Tailwind 4 em um arquivo CSS, com os valores do demo; site e app importam o mesmo arquivo.
- Paleta, cantos e sombras padrão do Tailwind removidos, para a regra F07 valer também nas classes.
- Inter instalada como dependência e servida pelo próprio site e app.
- Páginas provisórias ganharam margem e o texto secundário, para usar o tema.
- Ficaram de fora os ícones (entram com a primeira tela que os usar) e os componentes do demo.

Feito direto, sem os agentes.

## Arquivos
`shared/ui/src/theme.css`, `shared/ui/package.json`, `frontend/web/postcss.config.mjs`, `frontend/mobile/vite.config.ts`, entrada e página inicial dos dois apps, READMEs e brain.

## Reaproveitado
Valores de `docs/design/demo-v2.html`. `motionTokens` continua em `theme.ts`.

## Reutilizável
Tema visual (`@app/ui/theme.css`).

## Verificação
- `check` e `build` passando.
- Site e app compilados, abertos no Edge sem janela em 1280 e 390 px: cores, fonte, tamanhos e largura conforme o tema, sem recurso externo nem rolagem horizontal.
- Arquivo temporário em `shared/ui/src`, apagado em seguida: as classes de cores, cantos, sombras e textos foram geradas nos dois apps; as padrão removidas, não.
- Sem teste automatizado: não há bug nem regra de negócio.

## Armadilhas
- Classe usada só em `shared/ui` depende da linha `@source` do tema. Pacote novo com componentes (`shared/features`) precisa da própria linha.
- Cor, canto ou sombra fora do tema não gera classe e não dá erro.
