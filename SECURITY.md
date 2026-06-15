# Security Policy

## Reporting a Vulnerability

If you find a security vulnerability in this project, **do not open a public issue**.

Send a private report to: **wellycont@gmail.com**

Include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact

You can expect an acknowledgement within 48 hours.

---

## Security Architecture

### Authentication

- Passwords hashed with **bcryptjs** (cost factor 10)
- Sessions stored server-side with cryptographically random tokens (SHA-256 of 32 random bytes)
- Session cookies: `httpOnly`, `SameSite=lax`, `Secure` in production, 30-day expiry
- Password change enforced on first login after admin reset

### Authorization

- All protected routes check session on every request via `requireUsuario()` / `requireAdmin()`
- Admin status stored in the database, not in the session cookie
- Admin-only routes: question CRUD, CSV import/export, password reset, user listing

### Input Validation

- All API request bodies validated with [Zod](https://zod.dev) schemas before processing
- CSV import validates row structure, difficulty enum, and answer index bounds
- UUIDs validated before database operations

### Data Access

- All database queries use the Supabase JS client (parameterized — no raw SQL)
- Service role key used server-side only, never exposed to the client
- `NEXT_PUBLIC_*` variables contain only the project URL and anon key

### Rate Limiting

- Login endpoint limited to **10 attempts per IP per 15 minutes** (returns HTTP 429)

### HTTP Security Headers

Applied globally via `next.config.ts`:

| Header | Value |
|---|---|
| `X-Frame-Options` | `DENY` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` |

### File Uploads

- CSV import restricted to **admin users only**
- Files larger than **5 MB** are rejected (HTTP 413)

### Quiz Integrity

- Answers validated server-side against database records (never trust client scores)
- Quiz attempts bound to the authenticated user — cross-user submission is rejected
- Submissions older than **90 minutes** after quiz start are rejected (HTTP 410)

---

## Out of Scope

The following are known limitations and are **not** considered vulnerabilities for this project:

- Rate limiting is in-process (not distributed) — effective for single-instance deployments; upgrade to Upstash Redis for multi-instance production environments
- No CAPTCHA on registration — this is an internal tool for course participants
- No CSP header — to be added in a future release
