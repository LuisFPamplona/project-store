# Project Store

Projeto full-stack de loja online com frontend em Next.js e backend em Express + Prisma.

O repositório é dividido em duas partes principais:

- `client/` — app Next.js que consome a API
- `server/` — backend REST com autenticação, produtos, carrinho, pedidos e pagamentos

## Visão Geral

Este monorepo combina:

- Interface de usuário moderna com React, Next.js, Tailwind e shadcn/ui
- API backend em TypeScript com Express, Prisma, JWT, bcrypt e Zod
- Banco de dados relacional gerenciado pelo Prisma
- Testes unitários com Jest no backend

## Estrutura do Repositório

- `client/` — frontend Next.js
- `server/` — backend Express + Prisma

Cada pasta possui seu próprio `README.md` com instruções específicas.

## Recursos do Projeto

- Cadastro e login de usuários
- Autenticação JWT
- Perfil de usuário com carrinho de compras
- Listagem e gerenciamento de produtos
- Criação de pedidos a partir do carrinho
- Registro de pagamentos
- Permissões de admin para CRUD de produtos e alteração de roles

## Pré-requisitos

- Node.js 18 ou superior
- npm
- PostgreSQL

## Instalação Rápida

1. Instale dependências do backend:

```bash
cd server
npm install
```

2. Instale dependências do frontend:

```bash
cd ../client
npm install
```

3. Inicie o backend em uma porta diferente do frontend (por exemplo, 4000):

```bash
cd ../server
set PORT=4000
npm run dev
```

4. Inicie o frontend apontando para a API:

```bash
cd ../client
set NEXT_PUBLIC_API_URL=http://localhost:4000
npm run dev
```

5. Abra o app em `http://localhost:3000`

> O backend também fica acessível em `http://localhost:4000` se usado como exemplo.

## Variáveis de Ambiente

### Backend

- `DATABASE_URL` — URL de conexão com PostgreSQL
- `JWT_SECRET` — chave secreta para gerar tokens
- `PORT` — porta do servidor Express (padrão `3000`)

### Frontend

- `NEXT_PUBLIC_API_URL` — URL base para a API do backend

## Como Usar

1. Configure o banco de dados com Prisma:

```bash
cd server
npx prisma migrate dev
```

2. Inicie o backend e o frontend separadamente.

3. Acesse `http://localhost:3000` no navegador.

## Links Úteis

- `client/README.md` — instruções do frontend
- `server/README.md` — instruções do backend

## Licença

Projeto sem licença definida no repositório.
