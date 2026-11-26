# Projeto

## Ideia
Vitrine de serviços: profissionais cadastram profissões e serviços, e clientes buscam e entram em contato.

## Região (confirmado)
- Todas as cidades de Minas Gerais desde o início (D16).
- Cidades conforme o IBGE; o modelo comporta o Brasil, mas só Minas Gerais é liberada (D28).

## Contas (confirmado)
- Entrada com e-mail e senha primeiro; Google em fase posterior e SMS depois (D23, D46).
- Cadastro com nome, e-mail e senha, confirmação de e-mail e declaração de 18 anos ou mais (D39).
- Conta ativa, suspensa ou excluída; só o admin suspende (D40).
- A mesma conta alterna entre cliente e profissional (D17).
- A busca não exige conta; o contato exige login (D20).
- O CPF é coletado uma única vez por conta, nos dois papéis (D18), no primeiro contato ou ao ativar o perfil profissional, o que vier primeiro (D21).
- Profissional é pessoa física maior de 18 anos; empresas ficam para depois (D26).

## Equipe, prazo e orçamento
- Equipe: uma pessoa.
- Prazo: indefinido.
- Orçamento: a definir com um familiar.

## Catálogo e busca (confirmado)
- Poucas categorias no início, por exemplo reformas e serviços domésticos. Lista final em aberto.
- Serviços em lista padronizada por profissão, editável pelo admin, com descrição livre (D27).
- Ordem na busca: nota, perfil completo e rodízio (D30).
- Telefone liberado somente pelo botão de contato (D31).
- O profissional delimita a área de atendimento, que pode incluir cidades além daquela onde mora (D48).
- Detalhes da busca em discussão: `docs/busca.md`.

## Monetização
Grátis no início e assinatura depois. Quem paga, valor e benefícios: em aberto.

## Verificação (confirmado)
- Obrigatória para todos os profissionais.
- Os documentos exigidos se adaptam à profissão.

Regras:
- Todos enviam documento de identidade com foto e uma selfie.
- Cada profissão tem sua lista de documentos, cadastrada no banco e editável pelo admin, sem mudar código.
- Cada documento é obrigatório ou opcional e pode ter validade.
- O profissional aparece na busca de uma profissão só com todos os obrigatórios dela aprovados.
- Quem tem várias profissões é liberado em cada uma separadamente.
- Documento vencido retira o profissional daquela profissão até a renovação.
- Situações: pendente, aprovado, recusado (com motivo), vencido.
- Análise prévia por automação ou IA; em caso de dúvida, um administrador (D49).
- Registrar número e estado do registro profissional e o histórico das análises, e avisar antes do vencimento (D29).

| Profissão (exemplos) | Obrigatório além da identidade | Opcional |
|---|---|---|
| Diarista, pintor, pedreiro | nada | certificados, fotos |
| Eletricista | nada | certificado NR-10, curso técnico |
| Motorista | CNH com atividade remunerada (EAR) | |
| Engenheiro | registro no CREA | |
| Arquiteto | registro no CAU | |
| Advogado | inscrição na OAB | |
| Psicólogo | registro no CRP | |
| Personal trainer | registro no CREF | |

A tabela precisa ser validada antes do lançamento.

## Avaliações (confirmado, D22)
- Somente de clientes cadastrados que registraram contato pela plataforma.
- Uma por cliente e profissional.
- O profissional pode responder; há denúncia e moderação.

## Escopo do MVP (confirmado, D24)
Entra:
- Cadastro e login; uma conta alterna entre cliente e profissional
- Perfil profissional: profissões, serviços, região atendida, fotos
- Verificação de documento
- Busca por serviço e cidade
- Contato por WhatsApp, com registro do clique
- Avaliações
- Painel de administração

Fica para depois:
- Pagamentos e assinatura
- Chat interno
- Pedidos de orçamento

## Incentivos
No MVP (confirmado, D24): selo de verificado e "fundador".

| Público | Incentivo | Quando |
|---|---|---|
| Profissional | Selo de verificado | MVP |
| Profissional | "Fundador": meses de assinatura grátis para os primeiros cadastrados | MVP (quantidades em aberto) |
| Profissional | Indicação de colega rende meses de assinatura | depois (proposta) |
| Profissional | Destaque na busca por perfil completo e boas avaliações | ordem da busca (D30) |
| Cliente | Selo de avaliador por avaliações feitas, qualquer que seja a nota | depois (proposta) |

Cuidados: avaliações falsas e autoindicação. Sorteios e prêmios promocionais exigem autorização federal.

## Jurídico
Adiado pelo usuário. Resolver antes de coletar dados pessoais e documentos reais: LGPD (consentimento, exclusão de conta, prazo de guarda, selfie), termos de uso, privacidade, responsabilidade da plataforma e regras de publicidade das profissões regulamentadas.
