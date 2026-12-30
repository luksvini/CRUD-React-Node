# 📋 CRUD de Clientes com React e Supabase

### 🚀 [Acesse o projeto ao vivo aqui!](https://crud-react-node.onrender.com)

> ⏱️ O site roda no plano gratuito do Render: se ficou um tempo sem acessos, o **primeiro carregamento pode levar até 1 minuto**. Depois disso fica rápido.

Aplicação web para gerenciar clientes (cadastrar, listar, editar e excluir), com interface em português, busca em tempo real e banco de dados PostgreSQL hospedado no Supabase.

## Prints 📸

Lista de clientes com avaliação de 0 a 10 e status:

![Lista de clientes](docs/lista-clientes.png)

Formulário de novo cliente:

![Formulário de novo cliente](docs/novo-cliente.png)

## Funcionalidades 🛠️

- Cadastro, listagem, edição e exclusão de clientes
- Busca instantânea por nome, e-mail ou cargo
- Validação do formulário (campos obrigatórios, e-mail válido, avaliação de 0 a 10)
- Mensagens claras para e-mail duplicado e falhas de conexão
- Estados de tela: carregando, lista vazia e busca sem resultados
- Confirmação antes de excluir um cliente ou todos
- Botões para rolar rapidamente ao topo e ao final da página

## Tecnologias ⚙️

- **Front-end:** React, Vite e Tailwind CSS (com DaisyUI)
- **Banco de dados:** Supabase (PostgreSQL) com Row Level Security
- **Servidor:** Node.js e Express, apenas para servir o front-end compilado
- **Hospedagem:** Render

## Como executar localmente ▶️

1. Crie um projeto grátis no [Supabase](https://supabase.com) e rode o SQL abaixo no *SQL Editor*.
2. Em `front-end/`, copie `.env.example` para `.env` e preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` (em *Project Settings → API*).
3. Rode o front-end:

```bash
cd front-end
npm install
npm run dev
```

Para simular a produção (build + servidor Express), na raiz do projeto: `npm run build` e depois `npm start`.

### Banco de dados

```sql
create table public.clients_table (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  job text not null,
  rate smallint not null default 0 check (rate between 0 and 10), -- avaliação de 0 a 10,
  isactive boolean not null default false
);

alter table public.clients_table enable row level security;

-- Política aberta, apropriada para um projeto de demonstração
create policy "demo_acesso_publico" on public.clients_table
  for all to anon using (true) with check (true);

-- Faz o contador de IDs voltar a 1 quando a tabela fica vazia
create or replace function public.reset_clients_table_id()
returns void language plpgsql as $$
begin
  alter table public.clients_table alter column id restart with 1;
end;
$$;

grant usage on schema public to anon;
grant all on public.clients_table to anon;
grant execute on function public.reset_clients_table_id() to anon;
```

## Variáveis de ambiente 🔐

| Variável | Onde | Para que serve |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | front-end (build) | Endereço do projeto no Supabase |
| `VITE_SUPABASE_ANON_KEY` | front-end (build) | Chave pública (anon) do Supabase |

As variáveis `VITE_*` são gravadas no momento do build, então no Render é preciso refazer o deploy depois de alterá-las. A chave anon é pública por natureza; quem protege os dados são as políticas de RLS. Em um sistema real, troque a política aberta por regras com autenticação.

## Estrutura 📁

```
front-end/   # aplicação React (src/App.jsx, components/)
back-end/    # servidor Express que entrega o front-end compilado
```

## Melhorias futuras 🔭

- Autenticação de usuários e políticas de RLS por usuário
- Testes automatizados dos componentes
- Paginação para listas grandes
