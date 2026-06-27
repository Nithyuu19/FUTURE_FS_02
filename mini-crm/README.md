# Mini CRM — Client Lead Management System

A full-stack CRM application to manage leads from website contact forms.

## Tech Stack

| Layer    | Technology                         |
|----------|------------------------------------|
| Frontend | React 18, Vite, React Router v6    |
| Backend  | Node.js, Express.js                |
| Database | MongoDB + Mongoose                 |
| Auth     | JWT (stored in localStorage)       |
| Styling  | Plain CSS with CSS custom properties |

---

## Project Structure

```
mini-crm/
├── client/   # React frontend (Vite)
└── server/   # Node.js / Express backend
```

---

## Quick Start

### 1. Clone & install

```bash
# Backend
cd server
npm install
cp .env.example .env
# Edit .env — set MONGODB_URI and JWT_SECRET

# Frontend
cd ../client
npm install
cp .env.example .env
```

### 2. Seed sample data (optional)
```bash
cd server
npm run seed
# Creates: admin@minicrm.com / admin123 + 5 sample leads
```

### 3. Run both servers

**Terminal 1 — Backend:**
```bash
cd server && npm run dev
# Runs on http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd client && npm run dev
# Runs on http://localhost:5173
```

### 4. Open in browser
```
http://localhost:5173
```

Login with: `admin@minicrm.com` / `admin123`

---

## Features

- **Dashboard** — KPI cards, status breakdown, source chart, recent leads
- **Lead listing** — sortable table with search, filter by status/source, pagination
- **Lead detail** — full profile, inline status update, notes with timestamps
- **Add / Edit leads** — validated form with all lead fields
- **Notes** — per-lead notes with author tracking; delete by owner or admin
- **Secure auth** — JWT-based login, role-based access (admin / viewer)
- **Public contact form** — rate-limited `POST /api/v1/contact` endpoint for external sites

---

## API Summary

```
POST   /api/v1/auth/login
GET    /api/v1/auth/me

GET    /api/v1/leads               # ?status=new&search=alice&page=1
POST   /api/v1/leads
GET    /api/v1/leads/:id
PUT    /api/v1/leads/:id
PATCH  /api/v1/leads/:id/status
DELETE /api/v1/leads/:id           # admin only
POST   /api/v1/leads/:id/notes
DELETE /api/v1/leads/:id/notes/:noteId

GET    /api/v1/dashboard/stats
POST   /api/v1/contact             # public, rate-limited
```

---

## Deployment

- **Backend**: Deploy to Railway, Render, or Fly.io. Set all `.env` variables.
- **Frontend**: Deploy to Vercel or Netlify. Set `VITE_API_BASE_URL` to your backend URL.
- **Database**: Use MongoDB Atlas free tier.
