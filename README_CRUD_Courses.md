# CRUD com Prisma Puro — Tabelas `Course` e `Module`

Scripts **Node.js** que manipulam as tabelas `courses` e `modules` via **Prisma Client** — **sem rotas/API**.

## Requisitos
- **Node.js 18+**
- **npm** (vem com o Node)
- **SQLite** (arquivo `prisma/dev.db` será criado automaticamente)
- Projeto usa **ESM** (`"type": "module"` no `package.json`)

## Como rodar (passo a passo)

```bat
:: 1) Instale dependências
npm install

:: 2) Gere o Prisma Client e crie/atualize o banco SQLite (prisma/dev.db)
npm run prisma:generate
npm run db:push

:: 3) (Opcional, mas útil) Abra o Prisma Studio para ver/editar dados
npm run studio
