# 0004: bibliotecas de animação

- Data: 2026-11-25
- Tags: animação, landing page, Motion, GSAP
- Status: parcial (aprovadas; Motion instalada em 0005, GSAP pendente)

## Pedido
Elementos animados e bonitos para chamar atenção, por exemplo em uma landing page.

## Solução
Motion para a interface e GSAP só para rolagem na landing page. Regras de uso em `instrucoes/frontend.md`.

## Arquivos
`brain/arquitetura.md`, `brain/instrucoes/frontend.md`, `brain/decisoes.md`.

## Reaproveitado
Instruções de frontend (0002).

## Reutilizável
Regras de animação.

## Verificação
Licença do GSAP e tamanho do Motion pesquisados na web. Desempenho ainda não medido.

## Armadilhas
Motion e GSAP dependem do navegador: funcionam com Capacitor, não com React Native (D15).
