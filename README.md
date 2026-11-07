# college-work-stock

Protótipo simples de controle de estoque baseado no projeto `controle-estoque2.0`.
A principal funcionalidade é **subtrair os produtos do estoque automaticamente conforme os pedidos são feitos**.

Mesma arquitetura do sistema antigo (Vite + Tailwind + JS puro, SPA com router próprio),
trocando o Firebase por um banco **MySQL local** acessado por uma API Node (Express).

> Protótipo acadêmico: não há preocupação com segurança (senha em texto puro, sem token).

## Telas
- **Login** – email e senha (usuário padrão: `admin@admin.com` / `123456`)
- **Home** – resumo (produtos, pedidos, produtos sem estoque)
- **Produtos** (`/Estoque`) – CRUD de produtos (cadastrar, listar, editar, excluir)
- **Pedidos** (`/Pedidos`) – faz pedidos, marca como pronto, exclui

## Como funciona a subtração automática
Igual ao sistema antigo: o produto guarda a **quantidade cadastrada** e a
**quantidade atual** é calculada como `quantidade cadastrada - soma dos pedidos daquele produto`.
- Ao fazer um pedido o estoque atual diminui na hora.
- Não deixa pedir mais do que tem (“Estoque insuficiente”).
- No select de pedidos só aparecem produtos com estoque atual > 0.
- Se um pedido é excluído, a quantidade volta para o estoque.

## Como rodar
1. Ter o MySQL rodando e criar o banco:
   ```bash
   mysql -u root -p < database.sql
   ```
2. Criar o arquivo `.env` na **raiz do projeto** (mesma pasta do `package.json`) a partir do exemplo e ajustar com os dados do seu MySQL:
   ```bash
   cp .env.example .env
   ```
   O `.env` é lido só pelo servidor (`server/db.js`), nunca pelo front-end. Sem `.env`, são usados os padrões (`localhost`, `root`, senha vazia, `controle_estoque`).
3. Instalar e rodar (sobe a API na porta 3000 e o Vite na 5173):
   ```bash
   npm install
   npm run dev
   ```
4. Abrir http://localhost:5173

## Estrutura
```
database.sql                  -> criação das tabelas (users, products, orders)
server/                       -> API Node + MySQL
  server.js
  db.js                       -> conexão com o MySQL
  routes/auth.js | products.js | orders.js
public/pages/                 -> HTML de cada tela (carregado pelo router)
src/
  app.js                      -> router (rotas públicas/privadas)
  services/api.js             -> fetch para a API (substitui o db do Firebase)
  components/                 -> navbar, toastify, loadingOverlay, date
  pages/login-admin/script-login/  -> login, logout e checagem de rota
  pages/homePage/             -> resumo da home
  pages/estoquePage/          -> CRUD de produtos (feature-db / feature-display)
  pages/pedidoPage/           -> pedidos (feature-db / feature-display)
```
