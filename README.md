# Microservice-based Application(Revest-assignment)

A full-stack monorepo implementing three Nest.js microservices (Product, Order, User) with PostgreSQL, Redis sessions, and a Next.js frontend with a secure BFF (Backend-for-Frontend) pattern.

## Architecture

```mermaid
flowchart TB
  Browser -->|HttpOnly cookie| BFF[Next.js BFF :3000]
  BFF -->|Session validation| UserSvc[User Service :3003]
  BFF -->|Internal JWT| OrderSvc[Order Service :3002]
  BFF --> ProductSvc[Product Service :3001]
  UserSvc --> UserDB[(user_db PostgreSQL)]
  ProductSvc --> ProductDB[(product_db PostgreSQL)]
  OrderSvc --> OrderDB[(order_db PostgreSQL)]
  UserSvc --> Redis[(Redis sessions)]
  OrderSvc -->|API key| ProductSvc
  OrderSvc -->|API key| UserSvc
```

| Service | Port | Database | Responsibility |
|---------|------|----------|----------------|
| **Product Service** | 3001 | `product_db` | Product catalog, stock management |
| **Order Service** | 3002 | `order_db` | Order orchestration, inter-service calls |
| **User Service** | 3003 | `user_db` | Users, auth, Redis sessions |
| **Frontend (BFF)** | 3000 | — | JSON-driven signup, secure API proxy |
| **PostgreSQL** | 5432 | 3 databases | Persistent SQL storage |
| **Redis** | 6379 | — | Session store only |

## Prerequisites

- **Node.js** 18+ and npm
- **Docker** and Docker Compose (for PostgreSQL and Redis)
- Optional: `psql` CLI (migrations also work via Docker)

## Quick Start

### 1. Start infrastructure

```bash
docker compose up -d
```

This starts:
- **PostgreSQL 16** on port `5432` (creates `user_db`, `product_db`, `order_db`)
- **Redis 7** on port `6379`

> If port 6379 is already in use, an existing local Redis instance is fine.

### 2. Run database migrations

Apply SQL schema to all three PostgreSQL databases:

```bash
chmod +x backend/scripts/run-migrations.sh
./backend/scripts/run-migrations.sh
```

Migration files:

| Database | Migration |
|----------|-----------|
| `user_db` | `backend/scripts/migrations/user_db/001_create_users.sql` |
| `product_db` | `backend/scripts/migrations/product_db/001_create_products.sql` |
| `order_db` | `backend/scripts/migrations/order_db/001_create_orders.sql` |

> In development, TypeORM `synchronize: true` also auto-syncs entities. Use migrations for production.

### 3. Configure environment variables

Copy example env files (already done if you cloned with defaults):

```bash
cp backend/product-service/.env.example backend/product-service/.env
cp backend/user-service/.env.example backend/user-service/.env
cp backend/order-service/.env.example backend/order-service/.env
cp frontend/.env.example frontend/.env.local
```

**Important:** Use the same `SERVICE_API_KEY` and `JWT_SECRET` across all services and the frontend.

### 4. Install dependencies

```bash
cd backend/product-service && npm install
cd ../user-service && npm install
cd ../order-service && npm install
cd ../../frontend && npm install
```

### 5. Start all services

Open **four separate terminals**:

```bash
# Terminal 1 — Product Service
cd backend/product-service && npm run start:dev

# Terminal 2 — User Service
cd backend/user-service && npm run start:dev

# Terminal 3 — Order Service
cd backend/order-service && npm run start:dev

# Terminal 4 — Frontend
cd frontend && npm run dev
# If dev mode shows 404 on /api routes (file watcher limits), use production mode:
# cd frontend && npm run build && npm run start
```

Open **http://localhost:3000**

## Environment Variables

### Product Service (`backend/product-service/.env`)

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Service port | `3001` |
| `DATABASE_URL` | PostgreSQL connection | `postgresql://app:app_secret@localhost:5432/product_db` |
| `SERVICE_API_KEY` | Inter-service auth key | `change_me_min_32_chars...` |
| `ALLOWED_ORIGIN` | CORS origin | `http://localhost:3000` |

### User Service (`backend/user-service/.env`)

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Service port | `3003` |
| `DATABASE_URL` | PostgreSQL connection | `postgresql://app:app_secret@localhost:5432/user_db` |
| `REDIS_URL` | Redis connection | `redis://localhost:6379` |
| `SESSION_TTL_SECONDS` | Session TTL | `86400` |
| `JWT_SECRET` | Shared secret for internal JWT | `change_me_min_32_chars...` |
| `SERVICE_API_KEY` | Inter-service auth key | Same as product service |

### Order Service (`backend/order-service/.env`)

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Service port | `3002` |
| `DATABASE_URL` | PostgreSQL connection | `postgresql://app:app_secret@localhost:5432/order_db` |
| `PRODUCT_SERVICE_URL` | Product service URL | `http://localhost:3001` |
| `USER_SERVICE_URL` | User service URL | `http://localhost:3003` |
| `JWT_SECRET` | Must match user service / BFF | Same shared secret |
| `SERVICE_API_KEY` | Inter-service auth key | Same as other services |

### Frontend (`frontend/.env.local`)

| Variable | Description |
|----------|-------------|
| `PRODUCT_SERVICE_URL` | `http://localhost:3001` |
| `ORDER_SERVICE_URL` | `http://localhost:3002` |
| `USER_SERVICE_URL` | `http://localhost:3003` |
| `SERVICE_API_KEY` | Server-side only (never `NEXT_PUBLIC_*`) |
| `JWT_SECRET` | Used to mint internal JWT for Order service |

## End-to-End Flow

### Via UI

1. Open **http://localhost:3000** — dynamic signup form (JSON-driven)
2. Sign up → HttpOnly `sessionId` cookie set (no token in response body)
3. Go to **Orders** → create an order for a product
4. View orders with creator info and line items

### Via curl

```bash
# 1. Signup (saves HttpOnly cookie — no accessToken in response)
curl -c cookies.txt -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"fullName":"Jane Doe","email":"jane@example.com","password":"secret123","gender":"Female"}'

# 2. Create a product
curl -X POST http://localhost:3001/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Widget","sku":"WDG-001","price":29.99,"stockQuantity":100,"category":"Electronics"}'

# 3. Create order (replace PRODUCT_ID from step 2)
curl -b cookies.txt -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{"items":[{"productId":"PRODUCT_ID","quantity":2}]}'

# 4. List orders with creator info
curl -b cookies.txt http://localhost:3000/api/orders

# 5. Logout
curl -b cookies.txt -X POST http://localhost:3000/api/auth/logout
```

## Database Schema

### user_db.users

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | Auto-generated |
| full_name | VARCHAR(100) | Required |
| email | VARCHAR(255) | Unique |
| password_hash | VARCHAR(255) | bcrypt, never returned in API |
| gender | VARCHAR(50) | Optional |
| is_active | BOOLEAN | Default true |

### product_db.products

| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| name | VARCHAR(255) | |
| sku | VARCHAR(100) | Unique |
| price | DECIMAL(10,2) | |
| stock_quantity | INT | Atomic decrement on order |
| is_active | BOOLEAN | |

### order_db.orders + order_items

- `orders.created_by_user_id` — UUID reference to User service (no cross-DB FK)
- `order_items.product_id` — UUID reference to Product service
- Snapshots: `created_by_name`, `created_by_email`, `product_name`, `unit_price`

## Security

| Layer | Mechanism |
|-------|-----------|
| User auth | Redis session + HttpOnly cookie |
| BFF → Order | Short-lived internal JWT (60s), minted server-side |
| Inter-service | `x-service-api-key` header on internal endpoints |
| Browser | Never calls backend URLs directly; uses `/api/*` only |

## Project Structure

```
├── docker-compose.yml
├── README.md
├── backend/
│   ├── product-service/     # Nest.js — port 3001
│   ├── order-service/       # Nest.js — port 3002
│   ├── user-service/        # Nest.js — port 3003
│   ├── scripts/
│   │   ├── init-databases.sql
│   │   ├── run-migrations.sh
│   │   └── migrations/
│   └── shared/interfaces/
└── frontend/                # Next.js + MUI — port 3000
    ├── app/api/             # BFF route handlers
    ├── components/form/     # Dynamic JSON-driven form
    └── data/form-schema.json
```

## API Endpoints

### User Service (:3003)

| Method | Path | Auth |
|--------|------|------|
| POST | `/auth/signup` | Public |
| POST | `/auth/login` | Public |
| POST | `/auth/logout` | Cookie |
| GET | `/auth/me` | Cookie |
| GET | `/users/:id` | Service API key |

### Product Service (:3001)

| Method | Path | Auth |
|--------|------|------|
| GET/POST | `/products` | Public |
| GET/PUT/DELETE | `/products/:id` | Public |
| PATCH | `/products/:id/stock` | **Service API key required** |

### Order Service (:3002)

| Method | Path | Auth |
|--------|------|------|
| POST | `/orders` | Bearer JWT (BFF-minted) |
| GET | `/orders` | Bearer JWT |
| GET | `/orders/:id/products` | Bearer JWT |

## Troubleshooting

| Issue | Fix |
|-------|-----|
| `ECONNREFUSED` on DB | Run `docker compose up -d` and wait for Postgres health check |
| Redis connection failed | Ensure Redis is on `:6379` (`docker compose up -d` or local Redis) |
| Order creation 401 | Sign up/login first; cookie must be sent with `credentials: 'include'` |
| Stock PATCH 401 | Expected without service key — only Order service can call it |
| Migrations fail | Use `./backend/scripts/run-migrations.sh` (supports Docker fallback) |

## Development Notes

- **Database-per-service**: no shared PostgreSQL database; no cross-DB foreign keys
- **Redis**: sessions only — not used for products/orders/users
- **Frontend form**: driven by `frontend/data/form-schema.json` (TEXT, LIST, RADIO field types)
- **Production**: disable TypeORM `synchronize`; use SQL migrations only
