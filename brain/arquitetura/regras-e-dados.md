# Regras, endereços e entidades

## Onde ficam as regras (D32)
- Acesso e visibilidade: no banco, por políticas e funções. O banco é a autoridade.
- Formato dos dados: esquemas em `shared/core`, usados na tela e nas funções de servidor, e restrições equivalentes no banco (D45).
- Integrações externas: funções de servidor do Supabase.
- Regras de acesso e visibilidade não são reescritas em TypeScript; somente as de formato existem nos dois lugares (D45).
- O site não cria um backend próprio no Next.js que o app não consiga usar.

## Endereços do site (D35)
- `/mg/cidade/profissao`
- `/profissional/nome`

## Entidades iniciais
Usuário, perfil profissional, categoria, profissão, serviço, cidade, área de atendimento, tipo de documento, exigência de documento, documento enviado, verificação, contato, avaliação, selo.
