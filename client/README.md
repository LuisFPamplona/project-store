# Project Store — Client

O `client/` é o frontend da loja online, construído com Next.js 16, React 19 e TypeScript.

## Visão Geral

Este app exibe produtos e consome a API do backend para gerenciar autenticação, carrinho, pedidos e pagamentos.

## Funcionalidades

- Página inicial com grade de produtos
- Login e registro de usuário
- Carrinho de compras
- Integração com backend via Axios
- Token JWT armazenado em `localStorage`
- Redirecionamento em casos de erro de autenticação

## Pré-requisitos

- Node.js 18 ou superior
- npm
- Backend em execução e acessível por `NEXT_PUBLIC_API_URL`

## Instalação

```bash
cd client
npm install
```

## Configuração

Defina a URL da API backend com a variável de ambiente:

```bash
set NEXT_PUBLIC_API_URL=http://localhost:4000
```

No PowerShell:

```powershell
$env:NEXT_PUBLIC_API_URL = "http://localhost:4000"
```

## Execução

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`.

## Scripts

- `npm run dev` — inicia o servidor de desenvolvimento do Next.js
- `npm run build` — compila o app para produção
- `npm start` — inicia o app em modo de produção
- `npm run lint` — executa o ESLint

## Estrutura Principal

- `src/app/` — páginas e rotas do Next.js
- `src/modules/` — módulos de autenticação, produtos, carrinho e UI
- `src/lib/axios.ts` — cliente Axios com base URL do backend
- `public/` — ativos estáticos

## Observações

O frontend consome a API do backend em `NEXT_PUBLIC_API_URL`, por isso o backend deve rodar em outra porta diferente de `3000`.
