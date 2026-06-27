# Mini CRM — Backend

Node.js / Express / MongoDB REST API for the Client Lead Management System.

## Quick Start

### 1. Install dependencies
```bash
cd server
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Edit .env and set MONGODB_URI and JWT_SECRET
```

### 3. Seed sample data (optional)
```bash
npm run seed
# Creates: admin@minicrm.com / admin123 + 5 sample leads
```

### 4. Start development server
```bash
npm run dev
# Runs on http://localhost:5000
```

---

## API Reference

### Auth
| Method | Endpoint              | Access  | Body                         |
|--------|-----------------------|---------|------------------------------|
| POST   | /api/v1/auth/register | Public  | name, email, password, role  |
| POST   | /api/v1/auth/login    | Public  | email, password              |
| GET    | /api/v1/auth/me       | Private | —                            |
| POST   | /api/v1/auth/logout   | Private | —                            |

### Leads
| Method | Endpoint                        | Access  | Notes                         |
|--------|---------------------------------|---------|-------------------------------|
| GET    | /api/v1/leads                   | Private | ?status=new&search=alice&page=1 |
| POST   | /api/v1/leads                   | Private | Create lead                    |
| GET    | /api/v1/leads/:id               | Private | Single lead with notes         |
| PUT    | /api/v1/leads/:id               | Private | Full update                    |
| PATCH  | /api/v1/leads/:id/status        | Private | { status: "contacted" }        |
| DELETE | /api/v1/leads/:id               | Admin   | Permanent delete               |
| POST   | /api/v1/leads/:id/notes         | Private | { content: "..." }             |
| DELETE | /api/v1/leads/:id/notes/:noteId | Private | Owner or admin only            |

### Dashboard
| Method | Endpoint                  | Access  |
|--------|---------------------------|---------|
| GET    | /api/v1/dashboard/stats   | Private |

### Public Contact Form
| Method | Endpoint          | Access | Rate Limit |
|--------|-------------------|--------|------------|
| POST   | /api/v1/contact   | Public | 10 / 15min |

---

## Query Parameters (GET /api/v1/leads)

| Param     | Example         | Description             |
|-----------|-----------------|-------------------------|
| status    | `?status=new`   | Filter by status        |
| source    | `?source=website` | Filter by source      |
| search    | `?search=alice` | Search name/email/company |
| startDate | `?startDate=2024-01-01` | Created after  |
| endDate   | `?endDate=2024-12-31`   | Created before |
| sortBy    | `?sortBy=name`  | Sort field              |
| order     | `?order=asc`    | asc or desc (default)  |
| page      | `?page=2`       | Page number             |
| limit     | `?limit=10`     | Results per page (max 100) |

---

## Project Structure

```
server/
├── config/         # DB connection
├── controllers/    # Route handlers
├── middleware/     # Auth, roles, rate limiting, error handler
├── models/         # Mongoose schemas
├── routes/         # Express routers
├── services/       # Business logic
├── utils/          # Helpers, validators, seeder
├── app.js          # Express app
└── server.js       # Entry point
```
