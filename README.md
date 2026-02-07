# Esport Tournament (MERN)

A MERN-stack esports website with:
- **MongoDB + Mongoose** for teams, tournaments, and matches
- **Express + Node.js** REST API at `/api`
- **React + Vite** frontend dashboard

## Run locally

### 1) Backend
```bash
cd Server
npm install
cp .env.example .env
npm run dev
```

### 2) Frontend
```bash
cd Client
npm install
npm run dev
```

The frontend runs on Vite and proxies API calls from `/api` to `http://localhost:5000`.
