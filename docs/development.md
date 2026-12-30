# Local Development

## Prerequisites

Install:

- Node.js 22+
- pnpm
- Docker
- Docker Compose

Verify pnpm:

```bash
pnpm --version
```

## Environment Variables

Create `.env` at the repository root.

| Variable | Purpose |
| --- | --- |
| `MONGO_ROOT_USERNAME` | MongoDB root username |
| `MONGO_ROOT_PASSWORD` | MongoDB root password |
| `MONGO_DATABASE` | Application database name |
| `PORT` | Backend HTTP port |
| `MONGODB_URI` | Full Mongoose connection URL |
| `JWT_ACCESS_SECRET` | Access JWT signing secret |
| `JWT_REFRESH_SECRET` | Refresh JWT signing secret |
| `JWT_ACCESS_EXPIRES_IN` | Access JWT duration |
| `JWT_REFRESH_EXPIRES_IN` | Refresh JWT duration |

Example duration values include `15m`, `1h`, and `7d`.

## Start Docker Services

```bash
docker compose up --build
```

The backend will connect to MongoDB and listen on port `5000`.

Check the backend:

```bash
curl http://localhost:5000/health
```

View logs:

```bash
docker compose logs -f backend
```

Stop services:

```bash
docker compose down
```

## Backend Commands

```bash
cd backend
pnpm install
pnpm dev
pnpm typecheck
pnpm build
pnpm start
```

`pnpm dev` executes `tsx watch src/server.ts`.
`pnpm build` compiles TypeScript into `dist/`.
`pnpm start` runs `dist/server.js`.

## Frontend Commands

```bash
cd frontend
pnpm install
pnpm dev
pnpm lint
pnpm build
pnpm start
```

The frontend runs on `http://localhost:3000` by default.

## Development Notes

- Changes in the backend source directory are watched inside Docker.
- Docker Compose mounts the backend directory and excludes `/app/node_modules`.
- MongoDB data persists in the `mongodb_data` volume.
- Do not use development JWT secrets or database credentials in production.
- The backend should receive a MongoDB URI that uses the Docker service hostname `mongodb` when running inside Compose.
