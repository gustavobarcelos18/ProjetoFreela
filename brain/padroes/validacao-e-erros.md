# Validação e erros

## Validação de campos (D45)
- Todo campo tem três barreiras: a tela restringe a digitação, um esquema em `shared/core` valida o valor e o banco recusa o inválido (tipo, `not null`, `check`, único, chave estrangeira).
- O banco é a última barreira: precisa recusar o valor mesmo quando a API é chamada direto.
- Campo numérico não aceita letra. CPF e telefone são gravados só com dígitos.
- CPF valida os dígitos verificadores; telefone valida DDD e formato.
- A regra de formato é testada no esquema e no banco com os mesmos casos válidos e inválidos.

## Erros (D44)
- Um único formato em `shared/api`, com mensagens em português.
