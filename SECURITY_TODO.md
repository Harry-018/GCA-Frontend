# Remaining Security Risks (Pinned)

Status: deferred on 2026-12-02. Nothing here is fixed yet.
Context: HttpOnly `gca_session` cookie auth is implemented and the JWT is no longer
stored in `localStorage`. These are the remaining items before the system should
handle real student/admin data.

---

## Priority 1 - fix before production

### 1. CSRF protection (HIGH)
- Current production behavior: `SameSite=None` when the cookie is `Secure`, and
  there is no CSRF token or `Origin`/`Referer` validation on writes.
- CORS is **not** CSRF protection. JSON fetches are preflighted, but simple form
  posts (`urlencoded`, `multipart`, `text/plain`) and state-changing GETs still
  send the cookie cross-site.
- Preferred fix: deploy frontend + API under one registrable domain
  (`app.example.com` + `api.example.com`, or one origin with `/api` proxied),
  then set:
  - `COOKIE_SECURE=true`
  - `COOKIE_SAME_SITE=lax`
  - `FRONTEND_URL=https://app.example.com`
  - do **not** set `COOKIE_DOMAIN`
- If the deployment must stay cross-site (`*.vercel.app` + `*.onrender.com`):
  add a CSRF token (double-submit or synchronizer token) and validate
  `Origin`/`Referer` on every state-changing request.
- Never use `GET` for state changes (`SameSite=Lax` still allows top-level GETs).
- Relevant: `GCA-Backend/functions/sessionCookie.js`, `GCA-Backend/server.js`,
  write controllers/routes.

### 2. Login rate limiting / lockout (HIGH)
- No rate limit or lockout currently on `/api/auth/login`.
- Add per-IP + per-email limits to login, forgot-password, OTP, and activation
  endpoints (e.g. 5-10 attempts per 15 minutes, then back off).
- Set Express `trust proxy` if deployed behind a reverse proxy so client IPs are
  correct.

### 3. Remove leaked test credentials (HIGH hygiene)
- `GCA-Backend/functions/passwordHashing.js` contains commented test emails and a
  shared password.
- Remove that comment from source and rotate the affected accounts.

### 4. Session revocation (MEDIUM-HIGH)
- JWTs are stateless with no `jti` or token version. A stolen token or a logout on
  another device stays valid until the 1-hour expiry.
- Role changes (e.g. admin demoted) also take effect only after re-login.
- Add a `token_version`/`jti` denylist and bump it on password change or
  "log out everywhere"; or move to server-side sessions.

---

## Priority 2 - hardening

### 5. Validate the session on app load
- `localStorage.user` is trusted by the UI route guard. It is not a security
  boundary (the backend still enforces auth), but stale/tampered values can show
  the wrong UI.
- Add `GET /api/auth/me` and fetch it on load; treat the persisted `user` as a
  hint only.

### 6. Security headers / CSP
- No `helmet` or CSP. Add CSP, HSTS, `X-Frame-Options`, `X-Content-Type-Options`,
  and a sensible `Referrer-Policy`. A CSP is the second line of defense if an XSS
  sink ever appears.

### 7. Audit route authorization
- Confirm every sensitive route uses both `authenticate` and `authorize` with the
  correct roles. Do not rely on frontend route guards.

### 8. Input validation and error messages
- Validate request bodies/query params and cap upload size/type (multer).
- Return generic login errors to avoid account enumeration, and do not send raw
  `error.message` to clients on 500s.

### 9. Remove the bearer-token fallback
- `GCA-Backend/middleware/authMiddleware.js` still accepts
  `Authorization: Bearer` after the cookie. Remove it once no older client uses it.

### 10. Cookie hardening
- Consider the `__Host-gca_session` name in production (requires `Secure`,
  `Path=/`, no `Domain`).
- Keep the cookie host-only; avoid `COOKIE_DOMAIN`.
- Consider bcrypt cost 12 instead of 10.

### 11. Dependency hygiene
- Run `npm audit` on both frontend and backend and keep lockfiles current.

---

## Deployment notes

- Local dev: Vite proxies `/api` to `http://localhost:5000`, so CORS is not
  involved. This proxy is dev-only.
- Production: the frontend origin must be in the backend `FRONTEND_URL` allowlist,
  and CORS must keep `credentials: true` with the exact origin (never `*`).
- HTTPS everywhere. `SameSite=None` requires `Secure`; `http` vs `https` is
  cross-site under schemeful same-site.
- Same-site summary:
  - one origin (`https://example.com` + `/api`) -> no CORS, `Lax`/`Strict`.
  - subdomains (`app.example.com` + `api.example.com`) -> same-site, CORS needed,
    `Lax` works.
  - different domains/platform defaults -> cross-site, `None` + CSRF token.
- Backend `.env` is currently 0 bytes; restore `DB_*`, `JWT_SECRET`,
  `FRONTEND_URL`, and `COOKIE_*` before restarting the backend.
