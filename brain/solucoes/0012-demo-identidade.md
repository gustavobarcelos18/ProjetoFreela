# 0012: demo com identidade própria

- Data: 2026-11-27
- Tags: design, identidade, cores, placas, telas, protótipo, HTML, dúvidas
- Status: substituída por [0013](0013-ajustes-demo-2.md) (demo 3 recusado)

## Pedido
Trocar o visual do demo 2: menos arredondado, cores com identidade e estrutura que não pareça genérica. Antes, o usuário perguntou sobre dividir o demo para corrigir. Durante o trabalho, pediu que toda dúvida seja perguntada a ele.

## Solução
Foi criado um demo 3, com tema de placas, recusado e depois apagado com a autorização do usuário. A regra das dúvidas virou a D61, em `AGENTS.md`. Feito direto, sem os agentes.

## Arquivos
`AGENTS.md`, `docs/README.md`, `docs/design/README.md` e brain.

## Reaproveitado
Pessoas de exemplo, janela de login e modo celular do [0011](0011-demo-visual.md); exigências de `brain/projeto/verificacao.md`; propostas de `docs/busca.md`.

## Reutilizável
Nada entrou no catálogo: os demos não são código importável.

## Verificação
- `check` aprovado depois de apagar o demo 3. O demo 2 não foi alterado.

## Armadilhas
- O demo 3 foi recusado como "horrível". Não repetir o tema de placas.
- Correção é feita no demo atual: não criar outra versão (pedido do usuário).
- Ao dividir um demo em arquivos: `.js` soltos em `docs/` entram no ESLint e no knip, e o `check` precisa tratá-los.
- A direção visual foi escolhida antes de perguntar. Agora vale a D61.
