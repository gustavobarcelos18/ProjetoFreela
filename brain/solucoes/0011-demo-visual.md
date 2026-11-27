# 0011: demo visual do produto

- Data: 2026-11-27
- Tags: design, visual, cores, fontes, cartões, telas, perfis, protótipo, HTML, fotos
- Status: concluída (demo 2 aprovado na D62)

## Pedido
Coordenar o visual do projeto (telas, seções, tipos de perfil, cores, cartões, fontes) e criar um HTML de demonstração como modelo.

## Solução
A primeira versão (vários fluxos com opções trocáveis) foi recusada como amadora. A segunda segue uma direção só e mostra início, busca e perfil como um site. Detalhes em [docs/design](../../docs/design/README.md). Feito direto, sem os agentes: não há funcionalidade, tabela, regra de negócio nem segurança.

## Arquivos
`docs/design/` (dois demos, README e `fotos/`), `docs/README.md`, `brain/INDEX.md`, `brain/pendencias.md`. O arquivo da primeira versão não está mais na pasta.

## Reaproveitado
Decisões de produto e de contas, regras de `brain/instrucoes/frontend.md` e propostas de `docs/busca.md`. Pessoas de exemplo da primeira versão.

## Reutilizável
Nada entrou no catálogo: os demos não são código importável.

## Verificação
- `format:check` aprovado.
- Versão 2 no Edge sem janela: ícones carregados, sem rolagem lateral em computador e conferência por capturas em computador e celular.
- Não testado com fotos, em celular real, leitor de tela, Firefox ou Safari.

## Armadilhas
- Visual de vitrine depende de foto: blocos, desenhos e iniciais pareceram rascunho.
- Começar por poucas telas com uma direção só, e pedir referências antes de ampliar.
- A rede do computador usado bloqueia o download dos bancos de imagem StockSnap e rawpixel. Não contornar; usar fotos fornecidas pelo usuário.
- O Prettier confere HTML em `docs/`: formatar antes do commit.
