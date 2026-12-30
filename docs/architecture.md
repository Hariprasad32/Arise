# Architecture

## System Overview

Arise uses a browser-based Next.js frontend, an Express API, and MongoDB.

```text
Browser
   |
   | HTTP
   v
Next.js Frontend
   |
   | REST API
   v
Express Backend
   |
   | Mongoose
   v
MongoDB
```

Docker Compose runs MongoDB and the backend during development.

## Backend Structure

The backend uses modules for distinct business domains:

```text
src/
├── app.ts
├── server.ts
├── common/
├── config/
└── modules/
    ├── auth/
    └── organization/
```

Each module is intended to contain:

- `controllers`: HTTP request and response handling
- `dto`: input and output data shapes
- `models`: Mongoose schemas
- `repositories`: database access
- `services`: business logic
- `types`: TypeScript interfaces and types
- `validators`: request validation

The initial implementation uses a repository/service split:

```text
Controller
   -> Service
      -> Repository
         -> Mongoose Model
            -> MongoDB
```

## Multi-Tenancy

Organizations are separate tenants. Every user includes an `orgId`, and organization-specific queries must include that identifier.

Unique constraints include:

- One organization per `slug`
- One user email per organization

The unique user constraint is modeled as:

```text
{ orgId: 1, email: 1 }
```

## Authentication Model

Authentication is based on:

- Password hashes stored with bcrypt
- Short-lived access JWTs
- Longer-lived refresh JWTs
- Hashed refresh tokens stored in MongoDB
- Optional email-verification and password-reset tokens

Recommended identity payload:

```json
{
  "userId": "MongoDB object id",
  "orgId": "MongoDB object id",
  "role": "organization role"
}
```

Access tokens authorize API requests. Refresh tokens should be rotated and the previous token invalidated after successful use.

## Organization Lifecycle

Organizations move through:

1. `pending`
2. Organization profile setup
3. Plan selection
4. Finalization
5. `active`

An organization can be:

- `active`
- `suspended`
- `deprovisioned`

Onboarding is represented independently through:

- `profile`
- `plan`
- `finalize`
- `done`

## Frontend Structure

The frontend uses the Next.js App Router:

```text
app/
├── layout.tsx
├── page.tsx
├── globals.css
└── favicon.ico
```

The layout supplies the global HTML shell and Geist fonts. The landing page is currently the create-next-app demonstration page.
