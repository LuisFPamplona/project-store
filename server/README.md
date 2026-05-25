# Project Store — Server

Backend REST para a loja online, construído com Node.js, TypeScript, Express e Prisma.

## O que ele faz

O servidor oferece:

- Autenticação JWT
- Registro e login de usuários
- CRUD de produtos com permissão de admin
- Gerenciamento de carrinho
- Criação de pedidos a partir do carrinho
- Registro de pagamentos
- Validação de dados com Zod
- Tratamento de erros centralizado

## Tecnologias

- Node.js
- TypeScript
- Express
- Prisma
- PostgreSQL
- JWT
- bcrypt
- Zod
- Jest

## Pré-requisitos

- Node.js 18 ou superior
- npm
- PostgreSQL

## Instalação

```bash
cd server
npm install
```

## Configuração

Defina as variáveis de ambiente necessárias:

- `DATABASE_URL` — conexão com PostgreSQL
- `JWT_SECRET` — chave de assinatura do token
- `PORT` — porta do servidor (padrão `3000`)

Exemplo no PowerShell:

```powershell
$env:DATABASE_URL = "postgresql://user:password@localhost:5432/project_store"
$env:JWT_SECRET = "your_jwt_secret_key"
$env:PORT = "4000"
```

## Banco de Dados

Execute as migrações:

```bash
npx prisma migrate dev
```

## Execução

```bash
npm run dev
```

O servidor será acessível em `http://localhost:<PORT>`.

## Testes

```bash
npm test
```

## Estrutura Principal

- `src/server.ts` — inicialização do Express
- `src/modules/auth` — autenticação
- `src/modules/users` — gerenciamento de usuários
- `src/modules/products` — produtos
- `src/modules/cart` — carrinho
- `src/modules/orders` — pedidos
- `src/modules/payment` — pagamentos
- `src/middlewares` — autenticação, autorização e validação
- `src/lib/prisma.ts` — cliente Prisma
- `src/errors` — tratamento de erros
- `__tests__/` — testes unitários

## Endpoints

### Autenticação

- `POST /api/sessions` — login
- `POST /api/users` — registro

### Produtos

- `GET /api/products`
- `POST /api/products` — admin
- `PATCH /api/products/:id` — admin
- `DELETE /api/products/:id` — admin

### Carrinho

- `GET /api/cart`
- `POST /api/cart`
- `PATCH /api/cart/:id`
- `DELETE /api/cart/:id`

### Pedidos

- `POST /api/orders`
- `GET /api/orders`
- `GET /api/orders/:id`

### Pagamentos

- `POST /api/payment/:id`

### Admin

- `PATCH /api/sessions/:id/role`

## Observação

O backend permite requisições vindas de `http://localhost:3000` via CORS. Ao desenvolver localmente, rode o backend em outra porta, como `4000`.

## Licença

Licença ISC.
