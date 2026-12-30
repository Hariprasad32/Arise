# API Design

## Implemented Endpoints

### Health Check

```http
GET /health
```

Response:

```json
{
  "success": true,
  "message": "backend is runnign perfectly"
}
```

## Planned Authentication API

The controller and route files do not exist yet. The following routes describe the intended API.

### Register Organization

```http
POST /auth/register
Content-Type: application/json
```

Request:

```json
{
  "organizationName": "Example Learning",
  "organizationSlug": "example-learning",
  "adminName": "Organization Admin",
  "adminMail": "admin@example.com",
  "password": "a-strong-password",
  "termsAccepted": true
}
```

Expected behavior:

1. Normalize the organization slug and email.
2. Reject an existing organization slug.
3. Hash the password.
4. Create the organization.
5. Create the initial `org_admin` user.
6. Deprovision the organization if user creation fails.

### Login

```http
POST /auth/login
Content-Type: application/json
```

Request:

```json
{
  "orgId": "MongoDB organization object id",
  "email": "admin@example.com",
  "password": "a-strong-password"
}
```

Expected response:

```json
{
  "accessToken": "JWT",
  "refreshToken": "JWT",
  "user": {
    "id": "MongoDB user object id",
    "orgId": "MongoDB organization object id",
    "name": "Organization Admin",
    "email": "admin@example.com",
    "role": "org_admin",
    "status": "invited"
  }
}
```

Deactivated and archived users must not receive a session.

### Refresh Session

```http
POST /auth/refresh
Authorization: Bearer <refresh-token>
```

The refresh token should be:

- Verified cryptographically
- Hashed and matched against MongoDB
- Checked for expiration
- Marked as consumed
- Replaced by a newly hashed refresh token

The response should contain a new access token and new refresh token.

## Recommended HTTP Conventions

- Use `201` for resource creation.
- Use `200` for successful reads and updates.
- Use `400` for malformed input.
- Use `401` for unauthenticated requests.
- Use `403` for authenticated users lacking permission.
- Use `404` for missing resources.
- Use `409` for uniqueness conflicts.
- Use `500` for unexpected server failures.

Sensitive values such as passwords and refresh tokens must not appear in normal success, error, or audit responses.
