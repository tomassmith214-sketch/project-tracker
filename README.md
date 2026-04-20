# Project Tracker

A fullstack mini project management system with change tracking and comments.

## Tech Stack

**Backend**
- Node.js 22 + Express 4 + TypeScript (strict)
- Prisma ORM 6 + PostgreSQL 16
- JWT authentication (jsonwebtoken + bcryptjs)
- Zod validation
- Pino logger
- Vitest + Supertest (tests)

**Frontend**
- React 18 + Vite + TypeScript (strict)
- React Router v6
- TanStack React Query (server state)
- Zustand (client state)
- React Hook Form + Zod (form validation)
- Framer Motion (animations)
- Tailwind CSS
- react-hot-toast

**DevOps**
- Docker + Docker Compose
- PostgreSQL 16 in Docker

## Getting Started

### Prerequisites
- Node.js 22+
- Docker and Docker Compose

### 1. Clone and setup

```bash
git clone <your-repo-url>
cd project-tracker
```

### 2. Configure environment

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Edit `backend/.env` and set a strong `JWT_SECRET`.

### 3. Start the database

```bash
docker compose up db -d
```

### 4. Run backend

```bash
cd backend
npm install
npx prisma migrate deploy
npm run dev
```

### 5. Run frontend (new terminal)

```bash
cd frontend
npm install
npm run dev
```

### 6. Open the app

```text
http://localhost:5173
```

### Run with Docker (full stack)

```bash
docker compose up --build
```

## API Endpoints

### Auth
POST /api/auth/register   — Register new user
POST /api/auth/login      — Login, receive JWT

### Projects (requires Authorization: Bearer <token>)
GET    /api/projects              — List all projects
POST   /api/projects              — Create project
GET    /api/projects/:id          — Get project by id
PATCH  /api/projects/:id          — Update project
DELETE /api/projects/:id          — Delete project
GET    /api/projects/:id/history  — Get change history

### Comments (requires Authorization: Bearer <token>)
GET    /api/projects/:id/comments           — List comments
POST   /api/projects/:id/comments           — Add comment
DELETE /api/projects/:id/comments/:cid      — Delete comment

## Business Rules

- Projects have statuses: planned -> active -> completed
- Completed projects **cannot be edited** (403 Forbidden)
- Comments can be added to completed projects
- All field changes are logged automatically with old/new values
- Only actually changed fields are recorded in history
- Projects are scoped to authenticated users

## Scaling to 100,000+ Projects

At 100,000+ projects the main bottlenecks are query performance and write throughput.

**Database layer:** Add composite indexes on `(user_id, created_at DESC)` for the project list query and `(project_id, changed_at DESC)` for history pagination. Switch from offset-based to cursor-based pagination to avoid expensive COUNT queries on large tables. Partition the `project_change_logs` table by month - this table grows fastest (one row per changed field per update) and partitioning keeps individual partition sizes manageable.

**Application layer:** Introduce Redis for caching hot project lists (short TTL, invalidated on mutation). Move change-log writes out of the synchronous request cycle into a message queue (e.g. BullMQ + Redis) - the client gets the updated project immediately, and the audit entries are persisted asynchronously. Add read replicas for GET-heavy endpoints. If comment volume also grows, extract comments into a separate service with its own database to avoid table contention.
