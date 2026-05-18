# StayHub — Full Stack (Airbnb-style)

React + Vite frontend (`airbnb-app`) and Express + Prisma API (`airbnb-api`).

## Download this project

**From GitHub (recommended):**

1. Open the repository link shared with you.
2. Click **Code** → **Download ZIP**, or run:
   ```bash
   git clone https://github.com/YOUR_USERNAME/stayhub-fullstack.git
   cd stayhub-fullstack
   ```

## Local setup

### 1. API (`airbnb-api`)

```bash
cd airbnb-api
cp .env.example .env
# Edit .env: DATABASE_URL, JWT_SECRET, etc.
npm install
npx prisma db push
npm run db:seed
npm run dev
```

API runs at `http://localhost:3000`.

### 2. Frontend (`airbnb-app`)

```bash
cd airbnb-app
npm install
# Create .env.local with:
# VITE_API_URL=http://localhost:3000/api/v1
npm run dev
```

App runs at `http://localhost:5173`.

## Seed accounts

| Role  | Email                     | Password      |
|-------|---------------------------|---------------|
| Admin | admin@gmail.com           | password123@  |
| Host  | aisha.host@example.com    | password123   |
| Guest | david.guest@example.com   | password123   |

## Deploy (optional)

- **Database:** Neon (PostgreSQL) → `DATABASE_URL` on Render
- **Backend:** Render → root folder `airbnb-api`, build `npm run build`, start `npm run start`
- **Frontend:** Vercel → root folder `airbnb-app`, env `VITE_API_URL=https://your-api.onrender.com/api/v1`
- **API env:** `CORS_ORIGIN` and `FRONTEND_URL` = your Vercel URL

Do not commit `.env` files. Use `.env.example` as a template only.
