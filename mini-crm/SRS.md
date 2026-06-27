# Software Requirements Specification (SRS)
## Client Lead Management System — Mini CRM
**Version:** 1.0 | **Status:** Draft — Awaiting Approval

---

## Table of Contents
1. Project Overview
2. Features
3. Database Schema
4. API Endpoints
5. Frontend Pages
6. Backend Architecture
7. Folder Structure
8. User Flow

---

## 1. Project Overview

| Field        | Detail                                      |
|--------------|---------------------------------------------|
| Project Name | Mini CRM — Client Lead Management System    |
| Purpose      | Manage client leads from website contact forms |
| Frontend     | React.js + CSS                              |
| Backend      | Node.js / Express.js                        |
| Database     | MongoDB (primary) / MySQL (alternative)     |
| Auth         | JWT-based secure admin access               |
| Deliverable  | Working app + source code hosted on GitHub  |

---

## 2. Features

### 2.1 Core Features

| # | Feature                    | Description                                                        |
|---|----------------------------|--------------------------------------------------------------------|
| 1 | Lead Listing               | View all leads in a sortable/filterable table (name, email, source, status) |
| 2 | Lead Creation              | Add new leads manually or via contact form submission              |
| 3 | Lead Status Management     | Update status: `new` → `contacted` → `converted` (or `lost`)      |
| 4 | Notes & Follow-ups         | Add timestamped notes per lead; schedule follow-up reminders       |
| 5 | Lead Detail View           | Full profile page per lead with activity history                   |
| 6 | Lead Edit / Delete         | CRUD operations on lead records                                    |
| 7 | Secure Admin Access        | JWT login; protected routes; role-based access (admin / viewer)    |
| 8 | Dashboard / Summary        | KPI cards: total leads, leads by status, recent activity           |
| 9 | Search & Filter            | Search by name/email; filter by status, source, date range         |
| 10 | Public Contact Form API   | Webhook-style endpoint to receive leads from external websites     |

### 2.2 Nice-to-Have (Post-MVP)
- Email notifications on new lead
- CSV export of leads
- Activity log / audit trail
- Pagination & infinite scroll

---

## 3. Database Schema

### Collection / Table: `users`
| Field        | Type     | Constraints              |
|--------------|----------|--------------------------|
| _id          | ObjectId | Primary Key              |
| name         | String   | Required                 |
| email        | String   | Required, Unique         |
| password     | String   | Hashed (bcrypt)          |
| role         | String   | `admin` / `viewer`       |
| createdAt    | Date     | Auto                     |

---

### Collection / Table: `leads`
| Field        | Type     | Constraints                                        |
|--------------|----------|----------------------------------------------------|
| _id          | ObjectId | Primary Key                                        |
| name         | String   | Required                                           |
| email        | String   | Required, Unique                                   |
| phone        | String   | Optional                                           |
| source       | String   | `website` / `referral` / `social` / `manual`      |
| status       | String   | `new` / `contacted` / `converted` / `lost`        |
| assignedTo   | ObjectId | Ref → users._id                                   |
| notes        | Array    | Embedded Note objects (see below)                  |
| followUpDate | Date     | Scheduled follow-up                                |
| createdAt    | Date     | Auto                                               |
| updatedAt    | Date     | Auto                                               |

**Embedded Note Object:**
| Field     | Type     | Description                  |
|-----------|----------|------------------------------|
| _id       | ObjectId | Auto                         |
| content   | String   | Note text                    |
| createdBy | ObjectId | Ref → users._id              |
| createdAt | Date     | Auto                         |

---

## 4. API Endpoints

**Base URL:** `/api/v1`
**Auth Header:** `Authorization: Bearer <JWT>`

### Auth Routes

| Method | Endpoint           | Access  | Description               |
|--------|--------------------|---------|---------------------------|
| POST   | /auth/register     | Public  | Register admin user        |
| POST   | /auth/login        | Public  | Login, returns JWT         |
| GET    | /auth/me           | Private | Get current user profile   |
| POST   | /auth/logout       | Private | Invalidate token           |

### Lead Routes

| Method | Endpoint               | Access  | Description                          |
|--------|------------------------|---------|--------------------------------------|
| GET    | /leads                 | Private | List all leads (filter/sort/search)  |
| POST   | /leads                 | Private | Create new lead manually             |
| GET    | /leads/:id             | Private | Get single lead details              |
| PUT    | /leads/:id             | Private | Update lead info or status           |
| DELETE | /leads/:id             | Admin   | Delete a lead                        |
| PATCH  | /leads/:id/status      | Private | Update lead status only              |
| POST   | /leads/:id/notes       | Private | Add a note to a lead                 |
| DELETE | /leads/:id/notes/:nid  | Private | Delete a specific note               |

### Public Contact Form Route

| Method | Endpoint           | Access | Description                              |
|--------|--------------------|--------|------------------------------------------|
| POST   | /contact           | Public | Receive lead from external contact form  |

### Dashboard Route

| Method | Endpoint           | Access  | Description                     |
|--------|--------------------|---------|---------------------------------|
| GET    | /dashboard/stats   | Private | Aggregated stats for KPI cards  |

---

## 5. Frontend Pages

| Page              | Route              | Description                                           |
|-------------------|--------------------|-------------------------------------------------------|
| Login             | `/login`           | Admin login form with JWT auth                        |
| Dashboard         | `/`                | KPI cards + recent leads summary                      |
| Leads List        | `/leads`           | Table with search, filter, sort; pagination           |
| Lead Detail       | `/leads/:id`       | Full lead profile, notes, status timeline             |
| Add Lead          | `/leads/new`       | Form to manually create a lead                        |
| Edit Lead         | `/leads/:id/edit`  | Pre-filled form to update lead                        |
| Not Found         | `*`                | 404 page                                              |

### Reusable Components
- `Navbar` — top navigation with user info and logout
- `LeadCard` / `LeadRow` — display unit for leads
- `StatusBadge` — colour-coded status pill
- `NotesList` + `NoteForm` — note display and input
- `FilterBar` — search input + status/source dropdowns
- `ConfirmModal` — delete confirmation dialog
- `ProtectedRoute` — HOC to guard authenticated routes

---

## 6. Backend Architecture

```
Client Request
      │
      ▼
  Express App (app.js)
      │
  ┌───┴────────────┐
  │   Middleware    │  cors, helmet, morgan, express.json, rateLimit
  └───┬────────────┘
      │
  ┌───▼─────────────────────┐
  │      Router Layer        │  /api/v1/auth, /leads, /contact, /dashboard
  └───┬─────────────────────┘
      │
  ┌───▼─────────────────────┐
  │    Controller Layer      │  authController, leadController, dashboardController
  └───┬─────────────────────┘
      │
  ┌───▼─────────────────────┐
  │     Service Layer        │  Business logic, validations, aggregations
  └───┬─────────────────────┘
      │
  ┌───▼─────────────────────┐
  │      Model Layer         │  Mongoose schemas (User, Lead)
  └───┬─────────────────────┘
      │
  ┌───▼─────────────────────┐
  │     MongoDB / MySQL      │  Database
  └─────────────────────────┘
```

**Key Middleware:**
- `authMiddleware.js` — verifies JWT on protected routes
- `roleMiddleware.js` — checks admin role for destructive actions
- `errorHandler.js` — centralised error response formatting
- `rateLimiter.js` — limits `/contact` endpoint to prevent spam

---

## 7. Folder Structure

```
mini-crm/
│
├── client/                          # React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/
│   │   │   └── axiosInstance.js     # Axios base config with JWT header
│   │   ├── assets/                  # Images, icons
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── StatusBadge.jsx
│   │   │   │   ├── ConfirmModal.jsx
│   │   │   │   └── ProtectedRoute.jsx
│   │   │   ├── leads/
│   │   │   │   ├── LeadTable.jsx
│   │   │   │   ├── LeadForm.jsx
│   │   │   │   ├── LeadCard.jsx
│   │   │   │   └── FilterBar.jsx
│   │   │   └── notes/
│   │   │       ├── NotesList.jsx
│   │   │       └── NoteForm.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx      # Global auth state
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   └── useLeads.js
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── LeadsListPage.jsx
│   │   │   ├── LeadDetailPage.jsx
│   │   │   ├── AddLeadPage.jsx
│   │   │   ├── EditLeadPage.jsx
│   │   │   └── NotFoundPage.jsx
│   │   ├── styles/
│   │   │   └── global.css
│   │   ├── utils/
│   │   │   └── helpers.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   └── package.json
│
├── server/                          # Node.js / Express Backend
│   ├── config/
│   │   └── db.js                    # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── leadController.js
│   │   └── dashboardController.js
│   ├── middleware/
│   │   ├── authMiddleware.js        # JWT verification
│   │   ├── roleMiddleware.js        # Admin check
│   │   ├── rateLimiter.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js                  # Mongoose schema
│   │   └── Lead.js                  # Mongoose schema
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── leadRoutes.js
│   │   ├── contactRoutes.js
│   │   └── dashboardRoutes.js
│   ├── services/
│   │   ├── authService.js           # Token generation, password hashing
│   │   └── leadService.js           # Business logic
│   ├── utils/
│   │   └── apiResponse.js           # Standardised JSON response helper
│   ├── .env
│   ├── app.js                       # Express app setup
│   └── server.js                    # Entry point, starts server
│
├── .gitignore
├── README.md
└── package.json                     # (optional root for monorepo scripts)
```

---

## 8. User Flow

### 8.1 Admin Login Flow
```
Admin visits /login
  → Enters email + password
  → POST /api/v1/auth/login
  → Server validates credentials, returns JWT
  → Token stored in localStorage / httpOnly cookie
  → Redirected to /dashboard
```

### 8.2 View & Manage Leads
```
Admin lands on /dashboard
  → Sees KPI cards (total, new, contacted, converted)
  → Navigates to /leads
  → Views lead table with search/filter controls
  → Clicks a lead → /leads/:id (detail view)
  → Updates status via dropdown → PATCH /leads/:id/status
  → Adds note via text area → POST /leads/:id/notes
```

### 8.3 Create Lead Manually
```
Admin clicks "Add Lead"
  → Navigates to /leads/new
  → Fills form (name, email, phone, source)
  → Submits → POST /api/v1/leads
  → Redirected to the new lead's detail page
```

### 8.4 Inbound Lead from Contact Form (Public)
```
Website visitor submits contact form
  → External site sends POST /api/v1/contact
  → Rate limiter checks request
  → Lead saved to DB with status = "new"
  → Admin sees it appear in lead list
```

### 8.5 Delete Lead
```
Admin opens lead detail
  → Clicks "Delete" button
  → Confirm modal appears
  → Confirms → DELETE /api/v1/leads/:id (admin only)
  → Redirected back to /leads
```

---

## 9. Environment Variables

### Server `.env`
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mini-crm
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

### Client `.env`
```
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

---

*SRS v1.0 — Awaiting approval before code generation begins.*
