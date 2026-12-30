# 📋 CRUD de Clientes com React

### 🚀 [Acesse o projeto ao vivo aqui!](https://crud-react-node.onrender.com)

Este é um projeto de CRUD (Create, Read, Update, Delete) de clientes desenvolvido com React no front-end e Node.js no back-end. O objetivo é permitir o gerenciamento de clientes de forma simples e eficiente.

## Funcionalidades 🛠️

✅ Cadastro de clientes 

✅ Listagem de clientes 

✅ Atualização de informações do cliente

✅ Exclusão de clientes

✅ Filtro de pesquisa por nome, e-mail ou cargo

✅ Botões para rolar rapidamente para o topo e o final da página

## Tecnologias Utilizadas ⚙️

- **Front-end**: React ⚛️
- **Estilização**: Tailwind CSS 🎨
- **Back-end**: Node.js, Express 🚀
- **Banco de dados**: Supabase 📝
- **Outras bibliotecas**: Axios (para requisições HTTP)

## Capturas de Tela 📸

### 🏠 Tela Inicial

Aqui, os clientes cadastrados são exibidos em uma tabela, permitindo edição e exclusão.

<img src= "https://github.com/user-attachments/assets/6eec12f1-735d-420e-b588-70dfaafe3e09"
width = "700"/>


### 🔍 Pesquisa de Clientes
Filtragem rápida por nome, e-mail ou cargo.

<img src = "https://github.com/user-attachments/assets/32d88baa-0d79-437b-a6a5-550e866ffa63"
width = "700"/>


### 📝 Edição de Cliente
Os dados do cliente podem ser alterados e salvos rapidamente.
<img src = "https://github.com/user-attachments/assets/71c6f2c5-9f6b-4c43-9e0e-cb5d7a09c0aa" 
width = "700"/>

### ❌ Confirmação de Exclusão
Antes de excluir um cliente, o sistema solicita confirmação para evitar exclusões acidentais.
<img src = "https://github.com/user-attachments/assets/cf2df621-34f5-48db-b9e8-4f352d94dd08"
width = "700"/>

### 📑 Formulário de Cadastro
Aqui, o usuário pode cadastrar um novo cliente preenchendo os campos obrigatórios.
<img src = "https://github.com/user-attachments/assets/aa46da9e-16a5-4a78-96de-bafc69c779ca8"
width = "700"/>


## Configuração (Supabase) 🔐

As chaves ficam em variáveis de ambiente, não no repositório:

- Localmente: em `front-end/`, copie `.env.example` para `.env` e preencha `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` e `VITE_USE_SUPABASE`.
- No Render: em *Environment*, crie as mesmas três variáveis antes de fazer o build.
- No Supabase, mantenha o RLS (Row Level Security) ativado na tabela `clients_table`, pois a chave anon é pública por natureza e quem protege os dados são as políticas.
