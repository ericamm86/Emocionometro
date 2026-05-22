# Emocionometro

Sistema fullstack para monitoramento emocional diario. Usuarios podem criar conta, registrar humor, estresse, energia, anotacoes e acompanhar indicadores em um dashboard com graficos.

O projeto tambem inclui deteccao de emocoes em tempo real pela camera, usando reconhecimento facial para identificar expressoes como felicidade, tristeza, neutralidade e cansaco em uma interface responsiva.

## Stack

- Frontend: React, Vite, React Router DOM, Axios, Tailwind CSS, Chart.js
- Backend: Node.js, Express, Prisma ORM, JWT, bcrypt
- Banco: PostgreSQL

## Estrutura

```txt
frontend/
  src/
    components/
    pages/
    routes/
    services/
    styles/

backend/
  src/
    controllers/
    middlewares/
    routes/
    services/
  prisma/
```

## Como rodar

### 1. PostgreSQL

Com Docker:

```bash
docker compose up -d
```

Ou use uma instancia local do PostgreSQL e ajuste a `DATABASE_URL`.

### 2. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

A API roda por padrao em `http://localhost:3333`.

### 3. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

A interface roda por padrao em `http://localhost:5173`.

## Rotas da API

- `POST /register` cria usuario
- `POST /login` autentica usuario
- `GET /profile` retorna perfil autenticado
- `POST /emocao` cria registro emocional
- `GET /emocoes` lista registros emocionais
- `GET /dashboard` retorna resumo, historico e dados para graficos

## Modelos

### User

- `id`
- `nome`
- `email`
- `senha`

### RegistroEmocional

- `id`
- `humor`
- `estresse`
- `energia`
- `anotacao`
- `data`
- `userId`

## Observacoes

- Senhas sao criptografadas com bcrypt.
- Rotas privadas usam JWT no header `Authorization: Bearer <token>`.
- O frontend armazena sessao em `localStorage`.
- Valores de humor, estresse e energia devem estar entre 1 e 10.
