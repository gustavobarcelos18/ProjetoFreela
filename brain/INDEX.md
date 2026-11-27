# Índice do brain

Regras de trabalho: `AGENTS.md`, na raiz.

Uma linha por item. Leia este arquivo primeiro e abra só o necessário.

## Base
Os quatro primeiros e `como-e.md` são índices: abra a parte indicada, não a pasta inteira.

- [projeto.md](projeto.md): produto
  - [visao](projeto/visao.md), [contas](projeto/contas.md), [categorias e busca](projeto/categorias-e-busca.md), [verificação](projeto/verificacao.md), [avaliações e incentivos](projeto/avaliacoes-e-incentivos.md), [MVP](projeto/mvp.md), [jurídico](projeto/juridico.md)
- [arquitetura.md](arquitetura.md): técnica
  - [stack](arquitetura/stack.md), [camadas](arquitetura/camadas.md), [regras e dados](arquitetura/regras-e-dados.md), [app](arquitetura/app.md), [segurança](arquitetura/seguranca.md)
- [padroes.md](padroes.md): como escrever e entregar
  - [código](padroes/codigo.md), [validação e erros](padroes/validacao-e-erros.md), [Git](padroes/git.md), [testes](padroes/testes.md), [verificação automática](padroes/verificacao.md), [documentação](padroes/documentacao.md)
- [decisoes.md](decisoes.md): o que foi decidido e por quê
  - [produto](decisoes/produto.md), [contas](decisoes/contas.md), [arquitetura](decisoes/arquitetura.md), [processo](decisoes/processo.md)
- [glossario.md](glossario.md): nome oficial de cada conceito
- [catalogo.md](catalogo.md): o que já existe e pode ser reaproveitado
- [pendencias.md](pendencias.md): perguntas em aberto

## Agentes e instruções
- [papeis/](papeis/): orquestrador, BA, dev, testes, revisor, setup
- [instrucoes/](instrucoes/): regras de [shared](instrucoes/shared.md), [frontend](instrucoes/frontend.md) e [backend](instrucoes/backend.md)
- [como-e.md](como-e.md): padrões a copiar no código

## Histórias
- [0001](../docs/historias/0001-cadastro-e-login.md): cadastro e login (aprovada, em fases)

## Documentos do produto
- [modelo-de-dados.md](../docs/modelo-de-dados.md): tabelas e acessos (aprovado, D69)
- [busca.md](../docs/busca.md): busca (em discussão)
- [design](../docs/design/README.md): visual aprovado (D62) e demo em HTML
- [integracao-continua.md](../docs/integracao-continua.md): GitHub Actions e SonarQube
- [estrutura-ia.md](../docs/estrutura-ia.md): agentes e atalhos

## Soluções (pedidos e como foram resolvidos)
- [0001](solucoes/0001-criacao-do-brain.md): criação do brain. Tags: documentação, memória, processo
- [0002](solucoes/0002-estrutura-de-agentes.md): agentes e pastas. Tags: agentes, instruções, estrutura, Copilot, Claude Code
- [0003](solucoes/0003-codex-e-verificacao.md): Codex e verificação por profissão. Tags: Codex, AGENTS.md, verificação, documentos, profissão
- [0004](solucoes/0004-bibliotecas-de-animacao.md): bibliotecas de animação. Tags: animação, landing page, Motion, GSAP
- [0005](solucoes/0005-setup-do-projeto.md): setup do projeto base. Tags: setup, monorepo, pnpm, Next.js, Capacitor, lint, hooks, Git
- [0006](solucoes/0006-decisoes-antes-de-construir.md): decisões antes de construir. Tags: decisões, contas, CPF, Playwright, região
- [0007](solucoes/0007-decisoes-git-e-ci.md): decisões, Git e CI. Tags: validação, cadastro, busca, fases, PR, GitHub Actions, SonarQube
- [0008](solucoes/0008-divisao-dos-documentos.md): divisão e preenchimento dos documentos. Tags: documentação, brain, índice, README, tokens
- [0009](solucoes/0009-validacoes-do-cadastro.md): validações do cadastro. Tags: cadastro, validação, Zod, senha, e-mail, Vitest, SonarQube
- [0010](solucoes/0010-agentes-e-brain-detalhados.md): agentes e brain detalhados. Tags: agentes, TDD, revisão, como-e, regras, documentação, modelos
- [0011](solucoes/0011-demo-visual.md): demo visual do produto. Tags: design, cores, fontes, cartões, telas, perfis, HTML
- [0012](solucoes/0012-demo-identidade.md): demo com identidade própria (recusado). Tags: design, identidade, placas, telas, HTML, dúvidas
- [0013](solucoes/0013-ajustes-demo-2.md): ajustes no demo 2. Tags: design, demo, cantos, cores, início, HTML
- [0014](solucoes/0014-fundo-animado.md): fundo animado na abertura do demo (substituída por 0015). Tags: animação, canvas, aurora, cores, início
- [0015](solucoes/0015-demo-clean.md): demo em estilo clean, sem animação. Tags: design, clean, Apple, cores, fontes, HTML
- [0016](solucoes/0016-opcoes-de-cor.md): opções de azul e de cor no demo. Tags: design, cores, azul, categorias, opções
- [0017](solucoes/0017-opcoes-de-abertura.md): opções de abertura do início no demo. Tags: design, início, abertura, frase, busca
- [0018](solucoes/0018-opcoes-de-busca.md): opções de busca e escolha de cidade no demo. Tags: design, busca, cidade, filtro, janela
- [0019](solucoes/0019-opcoes-de-frases.md): busca em linhas e escolha das frases. Tags: design, início, frases, textos, lugares, busca
- [0020](solucoes/0020-retirada-dos-paineis.md): imagem na abertura (em aberto) e retirada dos exemplos do demo. Tags: design, demo, abertura, imagem, frases, PR
- [0021](solucoes/0021-tema-visual.md): tema visual em shared/ui. Tags: tema, Tailwind, cores, fontes, design
- [0022](solucoes/0022-contraste.md): contraste do botão e do avatar. Tags: design, cores, contraste, acessibilidade, WCAG, tema
