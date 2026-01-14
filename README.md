# Village API

A comprehensive RESTful API for managing village administration data, built with NestJS and PostgreSQL. This system provides complete management of village demographics, governance structures, events, infrastructure, and administrative authorities.

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Database Setup](#-database-setup)
- [Running the Application](#-running-the-application)
- [API Documentation](#-api-documentation)
- [Project Structure](#-project-structure)
- [Development](#-development)
- [Testing](#-testing)
- [License](#-license)

## ✨ Features

### Core Modules

#### 1. **Authentication & Authorization**

- JWT-based authentication
- Role-based access control (ADMIN, OPERATOR, VIEWER)
- User registration and login
- Profile management

#### 2. **Population Management (Penduduk)**

- Complete citizen data management
- NIK (National Identity Number) tracking
- Family card (Kartu Keluarga) management
- Demographic statistics and reports:
  - Recap by RT/RW (neighborhood units)
  - Gender distribution
  - Education levels
  - Occupation statistics
- Pagination and search functionality

#### 3. **Geographic Information (Geografi Desa)**

- Village location and coordinates
- Administrative boundaries
- Distance from government centers
- Postal codes and regional codes

#### 4. **Village Governance Structure**

- **Dusun** (Hamlet) management
- **Rukun Warga (RW)** - Community Association
- **Rukun Tetangga (RT)** - Neighborhood Association
- Hierarchical organizational structure
- Leader assignment for each level

#### 5. **Village Authority (Kewenangan Desa)**

- Authority categories and fields
- Legal foundation documentation
- Authority establishment dates
- Comprehensive authority tracking

#### 6. **Village Apparatus (Aparatur Desa)**

- Village head and officials
- Secretary and council members
- Position and tenure tracking
- Annual records

#### 7. **Village Institutions (Lembaga Desa)**

- Non-governmental organizations
- Member tracking
- Leadership management

#### 8. **Event Management (Peristiwa)**

- **Security Events** (Keamanan):
  - Security operations
  - Crime tracking (theft, robbery, fraud, etc.)
  - Violence and drug-related incidents
- **Disaster Events** (Bencana):
  - Natural disasters
  - Non-natural disasters
  - Social disasters
- Event categorization and reporting

#### 9. **Infrastructure (Sarana Prasarana)**

- Public facilities tracking
- Educational facilities
- Healthcare facilities
- Religious facilities
- Condition monitoring (Active/Inactive)
- Quantity and status tracking

#### 10. **Village Monograph (Monografi Desa)**

- Annual population statistics
- Total households (KK)
- Gender distribution
- Demographic trends

## 🛠 Tech Stack

### Backend Framework

- **NestJS** (v11.0.1) - Progressive Node.js framework
- **TypeScript** (v5.7.3) - Type-safe JavaScript

### Database & ORM

- **PostgreSQL** (v15) - Primary database
- **Prisma** (v7.2.0) - Next-generation ORM
- **@prisma/adapter-pg** - PostgreSQL adapter

### Authentication & Security

- **Passport.js** - Authentication middleware
- **passport-jwt** - JWT strategy
- **passport-local** - Local strategy
- **bcrypt** (v6.0.0) - Password hashing
- **@nestjs/jwt** - JWT utilities

### Caching & Session

- **Redis** - In-memory data store
- **ioredis** (v5.8.2) - Redis client

### Validation

- **Zod** (v4.2.1) - TypeScript-first schema validation
- **class-validator** (v0.14.3) - Decorator-based validation
- **class-transformer** (v0.5.1) - Object transformation

### Logging

- **Winston** (v3.19.0) - Logging library
- **nest-winston** (v1.10.2) - NestJS Winston integration

### Development Tools

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Jest** - Testing framework
- **Webpack** - Module bundler with HMR support

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** >= 18.x
- **pnpm** >= 8.x (or npm/yarn)
- **PostgreSQL** >= 15.x
- **Redis** >= 7.x
- **Docker & Docker Compose** (optional, for containerized setup)

## 🚀 Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd village-backend/village-api
```

2. **Install dependencies**

```bash
pnpm install
```

## ⚙️ Configuration

1. **Create environment file**

```bash
cp .env.example .env
```

2. **Configure environment variables**

Edit `.env` file with your configuration:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/village_db?schema=public"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="1d"

# Redis
REDIS_HOST="localhost"
REDIS_PORT=6379
REDIS_PASSWORD=""

# App
PORT=3000
LOG_LEVEL="info"
NODE_ENV="development"
```

### Environment Variables Explained

| Variable         | Description                              | Default       |
| ---------------- | ---------------------------------------- | ------------- |
| `DATABASE_URL`   | PostgreSQL connection string             | -             |
| `JWT_SECRET`     | Secret key for JWT token signing         | -             |
| `JWT_EXPIRES_IN` | JWT token expiration time                | `1d`          |
| `REDIS_HOST`     | Redis server host                        | `localhost`   |
| `REDIS_PORT`     | Redis server port                        | `6379`        |
| `REDIS_PASSWORD` | Redis password (if required)             | -             |
| `PORT`           | Application port                         | `3000`        |
| `LOG_LEVEL`      | Logging level (error, warn, info, debug) | `info`        |
| `NODE_ENV`       | Environment (development, production)    | `development` |

## 🗄️ Database Setup

### Option 1: Using Docker Compose (Recommended)

Start PostgreSQL and Redis containers:

```bash
docker-compose up -d
```

This will start:

- PostgreSQL on port `5432`
- Redis on port `6379`

### Option 2: Manual Setup

Install and configure PostgreSQL and Redis manually on your system.

### Database Migration

1. **Generate Prisma Client**

```bash
pnpm run prisma:generate
```

2. **Run database migrations**

```bash
pnpm run prisma:migrate
```

3. **Push schema to database** (alternative to migrations)

```bash
pnpm run prisma:push
```

4. **Seed database** (if seed script is configured)

```bash
pnpm run prisma:seed
```

5. **Open Prisma Studio** (database GUI)

```bash
pnpm run prisma:studio
```

## 🏃 Running the Application

### Development Mode

```bash
# Standard development mode
pnpm run start:dev

# With Hot Module Replacement (HMR)
pnpm run start:dev
```

### Production Mode

```bash
# Build the application
pnpm run build

# Start production server
pnpm run start:prod
```

### Debug Mode

```bash
pnpm run start:debug
```

The API will be available at: `http://localhost:3000/api`

## 📚 API Documentation

### Base URL

```
http://localhost:3000/api
```

### Authentication Endpoints

| Method | Endpoint         | Description       | Auth Required |
| ------ | ---------------- | ----------------- | ------------- |
| POST   | `/auth/register` | Register new user | No            |
| POST   | `/auth/login`    | User login        | No            |
| GET    | `/auth/profile`  | Get user profile  | Yes           |

### Population Endpoints

| Method | Endpoint                        | Description                  | Auth Required |
| ------ | ------------------------------- | ---------------------------- | ------------- |
| POST   | `/penduduk`                     | Create citizen record        | Yes           |
| GET    | `/penduduk`                     | Get all citizens (paginated) | Yes           |
| GET    | `/penduduk/:id`                 | Get citizen by ID            | Yes           |
| GET    | `/penduduk/nik/:nik`            | Get citizen by NIK           | Yes           |
| PUT    | `/penduduk/:id`                 | Update citizen               | Yes           |
| DELETE | `/penduduk/:id`                 | Delete citizen               | Yes           |
| GET    | `/penduduk/rekap/rt-rw`         | Recap by RT/RW               | Yes           |
| GET    | `/penduduk/rekap/jenis-kelamin` | Recap by gender              | Yes           |
| GET    | `/penduduk/rekap/pendidikan`    | Recap by education           | Yes           |
| GET    | `/penduduk/rekap/pekerjaan`     | Recap by occupation          | Yes           |

### Geographic Endpoints

| Method | Endpoint    | Description                  | Auth Required |
| ------ | ----------- | ---------------------------- | ------------- |
| POST   | `/geograph` | Create/update geography data | Yes           |
| GET    | `/geograph` | Get village geography        | Yes           |

### Governance Structure Endpoints

#### Dusun (Hamlet)

| Method | Endpoint     | Description     | Auth Required |
| ------ | ------------ | --------------- | ------------- |
| POST   | `/dusun`     | Create dusun    | Yes           |
| GET    | `/dusun`     | Get all dusun   | Yes           |
| GET    | `/dusun/:id` | Get dusun by ID | Yes           |
| PUT    | `/dusun/:id` | Update dusun    | Yes           |
| DELETE | `/dusun/:id` | Delete dusun    | Yes           |

#### Rukun Warga (RW)

| Method | Endpoint           | Description  | Auth Required |
| ------ | ------------------ | ------------ | ------------- |
| POST   | `/rukun-warga`     | Create RW    | Yes           |
| GET    | `/rukun-warga`     | Get all RW   | Yes           |
| GET    | `/rukun-warga/:id` | Get RW by ID | Yes           |
| PUT    | `/rukun-warga/:id` | Update RW    | Yes           |
| DELETE | `/rukun-warga/:id` | Delete RW    | Yes           |

#### Rukun Tetangga (RT)

| Method | Endpoint              | Description  | Auth Required |
| ------ | --------------------- | ------------ | ------------- |
| POST   | `/rukun-tetangga`     | Create RT    | Yes           |
| GET    | `/rukun-tetangga`     | Get all RT   | Yes           |
| GET    | `/rukun-tetangga/:id` | Get RT by ID | Yes           |
| PUT    | `/rukun-tetangga/:id` | Update RT    | Yes           |
| DELETE | `/rukun-tetangga/:id` | Delete RT    | Yes           |

### Authority Endpoints

| Method | Endpoint               | Description              | Auth Required |
| ------ | ---------------------- | ------------------------ | ------------- |
| POST   | `/kewenangan`          | Create authority         | Yes           |
| GET    | `/kewenangan`          | Get all authorities      | Yes           |
| GET    | `/kewenangan/:id`      | Get authority by ID      | Yes           |
| PUT    | `/kewenangan/:id`      | Update authority         | Yes           |
| DELETE | `/kewenangan/:id`      | Delete authority         | Yes           |
| GET    | `/kewenangan/bidang`   | Get authority fields     | Yes           |
| GET    | `/kewenangan/kategori` | Get authority categories | Yes           |

### Event Endpoints

#### Security Events

| Method | Endpoint                  | Description             | Auth Required |
| ------ | ------------------------- | ----------------------- | ------------- |
| POST   | `/peristiwa/keamanan`     | Create security event   | Yes           |
| GET    | `/peristiwa/keamanan`     | Get all security events | Yes           |
| GET    | `/peristiwa/keamanan/:id` | Get event by ID         | Yes           |
| PUT    | `/peristiwa/keamanan/:id` | Update event            | Yes           |
| DELETE | `/peristiwa/keamanan/:id` | Delete event            | Yes           |

#### Disaster Events

| Method | Endpoint                 | Description             | Auth Required |
| ------ | ------------------------ | ----------------------- | ------------- |
| POST   | `/peristiwa/bencana`     | Create disaster event   | Yes           |
| GET    | `/peristiwa/bencana`     | Get all disaster events | Yes           |
| GET    | `/peristiwa/bencana/:id` | Get event by ID         | Yes           |
| PUT    | `/peristiwa/bencana/:id` | Update event            | Yes           |
| DELETE | `/peristiwa/bencana/:id` | Delete event            | Yes           |

### Infrastructure Endpoints

| Method | Endpoint       | Description              | Auth Required |
| ------ | -------------- | ------------------------ | ------------- |
| POST   | `/sarpras`     | Create infrastructure    | Yes           |
| GET    | `/sarpras`     | Get all infrastructure   | Yes           |
| GET    | `/sarpras/:id` | Get infrastructure by ID | Yes           |
| PUT    | `/sarpras/:id` | Update infrastructure    | Yes           |
| DELETE | `/sarpras/:id` | Delete infrastructure    | Yes           |

### Monograph Endpoints

| Method | Endpoint            | Description        | Auth Required |
| ------ | ------------------- | ------------------ | ------------- |
| POST   | `/monografi`        | Create monograph   | Yes           |
| GET    | `/monografi`        | Get all monographs | Yes           |
| GET    | `/monografi/:tahun` | Get by year        | Yes           |
| PUT    | `/monografi/:id`    | Update monograph   | Yes           |
| DELETE | `/monografi/:id`    | Delete monograph   | Yes           |

### Village Institution Endpoints

| Method | Endpoint            | Description           | Auth Required |
| ------ | ------------------- | --------------------- | ------------- |
| POST   | `/lembaga-desa`     | Create institution    | Yes           |
| GET    | `/lembaga-desa`     | Get all institutions  | Yes           |
| GET    | `/lembaga-desa/:id` | Get institution by ID | Yes           |
| PUT    | `/lembaga-desa/:id` | Update institution    | Yes           |
| DELETE | `/lembaga-desa/:id` | Delete institution    | Yes           |

### Query Parameters

Most GET endpoints support the following query parameters:

- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search term for filtering

Example:

```
GET /api/penduduk?page=1&limit=20&search=John
```

## 📁 Project Structure

```
village-api/
├── src/
│   ├── app.module.ts              # Root application module
│   ├── main.ts                    # Application entry point
│   │
│   ├── auth/                      # Authentication module
│   │   ├── guards/                # Auth guards (JWT, Local)
│   │   ├── strategies/            # Passport strategies
│   │   ├── dto/                   # Data transfer objects
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.module.ts
│   │
│   ├── users/                     # User management
│   ├── penduduk/                  # Population management
│   ├── geograph/                  # Geographic information
│   ├── dusun/                     # Hamlet management
│   ├── rukun-warga/               # RW management
│   ├── rukun-tetangga/            # RT management
│   ├── kewenangan/                # Authority management
│   │   ├── bidangKewenangan/      # Authority fields
│   │   └── kategoriKewenangan/    # Authority categories
│   ├── lembagaDesa/               # Village institutions
│   ├── peristiwa/                 # Event management
│   │   ├── keamanan/              # Security events
│   │   └── bencana/               # Disaster events
│   ├── sarpras/                   # Infrastructure
│   ├── monografi/                 # Village monograph
│   │
│   ├── common/                    # Shared utilities
│   │   ├── decorators/            # Custom decorators
│   │   ├── filters/               # Exception filters
│   │   ├── guards/                # Common guards
│   │   ├── interceptors/          # Interceptors
│   │   ├── pipes/                 # Validation pipes
│   │   └── logger/                # Logger module
│   │
│   ├── config/                    # Configuration
│   │   └── configuration.ts       # App configuration
│   │
│   └── infra/                     # Infrastructure layer
│       ├── prisma/                # Prisma ORM
│       │   ├── schema.prisma      # Database schema
│       │   └── prisma.service.ts
│       ├── redis/                 # Redis configuration
│       └── cache/                 # Cache module
│
├── test/                          # E2E tests
├── prisma.config.ts               # Prisma configuration
├── docker-compose.yml             # Docker services
├── tsconfig.json                  # TypeScript config
├── nest-cli.json                  # NestJS CLI config
├── package.json                   # Dependencies
└── README.md                      # This file
```

## 🔧 Development

### Code Formatting

```bash
# Format code
pnpm run format

# Lint code
pnpm run lint
```

### Database Management

```bash
# Generate Prisma client
pnpm run prisma:generate

# Create migration
pnpm run prisma:migrate

# Push schema changes
pnpm run prisma:push

# Open Prisma Studio
pnpm run prisma:studio
```

### Hot Module Replacement (HMR)

The application supports HMR for faster development:

```bash
pnpm run start:dev
```

Changes to your code will be reflected immediately without restarting the server.

## 🧪 Testing

```bash
# Unit tests
pnpm run test

# Watch mode
pnpm run test:watch

# Test coverage
pnpm run test:cov

# E2E tests
pnpm run test:e2e

# Debug tests
pnpm run test:debug
```

## 🏗️ Architecture

### Design Patterns

- **Module Pattern**: Each feature is organized as a NestJS module
- **Dependency Injection**: Services are injected via NestJS DI container
- **Repository Pattern**: Data access through Prisma repositories
- **DTO Pattern**: Data validation using Zod schemas
- **Guard Pattern**: Route protection with JWT guards
- **Interceptor Pattern**: Request/response logging and transformation
- **Filter Pattern**: Global exception handling

### Key Features

- **Type Safety**: Full TypeScript implementation
- **Validation**: Zod schema validation for all inputs
- **Authentication**: JWT-based with role-based access control
- **Logging**: Structured logging with Winston
- **Caching**: Redis-based caching layer
- **Error Handling**: Global exception filters for consistent error responses
- **Hot Reload**: Webpack HMR for development efficiency

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Rama**

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

---

**Version**: 0.2.0

