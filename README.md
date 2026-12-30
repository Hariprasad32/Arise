# Arise

Arise is a multi-organization SaaS platform currently under development. It is designed to provide organization onboarding, role-based access, employee management, assessments, and collaboration features.

## Repository Status

The repository contains working frontend build configuration, MongoDB/Docker infrastructure, and an initial backend domain implementation.

It is not yet a complete runnable SaaS application:

- The Next.js frontend is still based on the create-next-app starter page.
- Backend routes and controllers are not wired to Express.
- Authentication services exist, but refresh-token and TypeScript issues must be resolved.
- Subscription, assessment, and collaboration features are not implemented.

See [Project Status](./docs/project-status.md) for implementation details.

## Technology Stack

| Area | Technology |
| --- | --- |
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| Backend | Node.js 22, Express 5, TypeScript |
| Database | MongoDB 8, Mongoose 9 |
| Authentication | bcryptjs, JSON Web Tokens |
| Package Manager | pnpm |
| Infrastructure | Docker Compose |

## Repository Layout

```text
Arise/
├── backend/
│   ├── src/
│   │   ├── app.ts
│   │   ├── server.ts
│   │   ├── common/
│   │   │   ├── constants/
│   │   │   ├── errors/
│   │   │   ├── response/
│   │   │   ├── types/
│   │   │   └── utils/
│   │   ├── config/
│   │   └── modules/
│   │       ├── auth/
│   │       └── organization/
│   └── Dockerfile
├── frontend/
│   └── app/
├── compose.yml
└── docs/
```

## Core Domains

### Organizations

Each organization is an isolated tenant with:

- A unique slug
- Organization profile and contact information
- Pending, active, suspended, or deprovisioned status
- Profile, plan, finalize, or done onboarding state
- Optional selected plan
- Branding and feature settings
- Proficiency scale and assessment settings

### Users

Users belong to one organization and have:

- An organization role
- Invited, verified, active, deactivated, or archived status
- A bcrypt password hash
- Email and optional phone information
- Terms and email verification timestamps
- Notification preferences

### Roles

- `platform_admin`: overall platform administration
- `org_admin`: organization owner/administrator
- `hr_manager`: organization HR management
- `manager`: team and employee management
- `employee`: standard organization member

### Authentication

The backend model supports:

- Organization registration
- Organization administrator creation
- Login
- Access and refresh JWTs
- Password hashing
- Email-verification tokens
- Password-reset tokens
- Refresh-token hashes and expiration

## Getting Started

### Prerequisites

- Node.js 22 or later
- pnpm
- Docker and Docker Compose

### Configure the Environment

Create a `.env` file in the repository root:

```dotenv
MONGO_ROOT_USERNAME=arise
MONGO_ROOT_PASSWORD=change-me
MONGO_DATABASE=arise

PORT=5000
MONGODB_URI=mongodb://arise:change-me@localhost:27017/arise?authSource=admin
JWT_ACCESS_SECRET=replace-with-a-long-random-access-secret
JWT_REFRESH_SECRET=replace-with-a-long-random-refresh-secret
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
```

Do not commit real credentials or production secrets.

### Run With Docker

```bash
docker compose up --build
```

Available services:

- Backend: `http://localhost:5000`
- Health endpoint: `http://localhost:5000/health`
- MongoDB: `127.0.0.1:27017`

Stop the services:

```bash
docker compose down
```

To remove persisted database data:

```bash
docker compose down -v
```

### Run the Backend Locally

```bash
cd backend
pnpm install
pnpm dev
```

### Run the Frontend Locally

```bash
cd frontend
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Build and Validation

### Backend

```bash
cd backend
pnpm typecheck
pnpm build
```

The backend currently has known strict TypeScript compilation errors in its refresh-token implementation.

### Frontend

```bash
cd frontend
pnpm lint
pnpm build
```

The frontend production build currently succeeds.

## API Documentation

At present, the only implemented Express route is:

### Health Check

```http
GET /health
```

Example response:

```json
{
  "success": true,
  "message": "backend is runnign perfectly"
}
```

Planned authentication endpoints and request/response contracts are described in [API Design](./docs/api-design.md).

## Documentation

- [Architecture](./docs/architecture.md)
- [Local Development](./docs/development.md)
- [API Design](./docs/api-design.md)
- [Project Status](./docs/project-status.md)