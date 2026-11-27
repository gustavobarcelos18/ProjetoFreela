# Visual do produto

Status: **visual aprovado** (D62). Textos, categorias, nome e logo continuam em aberto.

Abrir no navegador, com internet (fontes e ícones vêm de fora). Dados fictícios; nada é enviado.

Correções são feitas no demo atual, sem criar outro (pedido do usuário). Exemplos visuais para escolha também são mostrados nele (D66) e saem depois.

| Arquivo | O que é | Situação |
|---|---|---|
| [demo-v2.html](demo-v2.html) | Início, busca e perfil como um site, em computador e celular | **atual** |
| [fotos/](fotos/README.md) | Fotos usadas pelo demo atual | vazia |

## Direção do demo 2
Pedido do usuário: estilo clean, no estilo Apple, sem animação.

- Fundo branco alternando com cinza claro; texto quase preto.
- Um azul só, nas ações, nos links e na faixa cheia do convite ao profissional (D63). Verde cheio somente no botão de WhatsApp.
- Fonte do sistema nos aparelhos Apple e Inter nos demais; ícones Lucide finos.
- Cabeçalho claro e translúcido.
- Abertura editorial (D64): frase grande à esquerda, linha divisória e busca na largura toda. As demais seções seguem centralizadas ou em grade.
- Busca da abertura em linhas (D65): campos grandes sublinhados; a cidade é escolhida em uma janela com digitação (no celular, sobe do rodapé). Os resultados usam a barra compacta com a mesma janela.
- Foto em destaque no cartão e no perfil; sem a foto, fundo cinza.
- No celular, botão de contato fixo no rodapé do perfil.
- Cantos levemente arredondados.

Os valores ficam nos tokens do início do arquivo.

## Ajustes pedidos
| Ajuste | Situação |
|---|---|
| Cartões arredondados demais | resolvido: o usuário preferiu manter os cantos discretos, sem botões em pílula |
| Cores sem identidade | resolvido: aprovada a base neutra com azul. Recusadas antes: azul e amarelo, petróleo e coral, vinho e areia, grafite e laranja e a primeira aurora |
| Estrutura genérica no início | resolvido: aprovada |
| Remover a animação e deixar clean, estilo Apple | resolvido: aprovado |
| Contraste do botão com o ponteiro em cima e das iniciais do avatar | resolvido: tons escurecidos (D70) |

## Frases
Em aberto. O painel "Lugares das frases" foi retirado a pedido do usuário, sem escolha; o demo mostra todas as frases, como estavam.

## Imagem na abertura
O usuário achou a abertura sem graça e quer uma imagem ilustrativa. Em aberto: posição e tipo. Origem escolhida: imagem gerada por IA. As opções ainda não estão no demo.

## Referências anteriores
O usuário citou uma página que fez e de que gostou, [Talent Valley](https://talent-valley-dw6o.vercel.app/) (escura, com animações). A direção atual, clean e sem animação, prevalece.

## Para decidir
1. Os lugares das frases e, depois, os textos.
2. A imagem da abertura (posição e tipo) e de onde vêm as fotos dos perfis.
3. Nome e logotipo (os do demo são provisórios).
4. O cartão mostra preço? (pergunta 3 de [busca](../busca.md))

## Propostas que aparecem no demo e não estavam decididas
- Textos das telas (em aberto, acima).
- Categorias de exemplo (a lista final está em aberto).
- "O que conferimos" no perfil e "Novo por aqui" para quem não tem avaliação.
- Cidades vizinhas ao lado dos resultados (de [busca](../busca.md)).

## Falta no demo 2
Cadastro, CPF, avaliação, área do profissional, administrador e os estados de carregando, vazio e erro.

## Ao construir as telas
- Usar o tema de [theme.css](../../shared/ui/src/theme.css), que já tem os tokens e a fonte embutida (regra F07).
- Embutir também os ícones no site e no app.
- Refazer as telas como componentes: o HTML do demo é referência visual, não código para copiar.
