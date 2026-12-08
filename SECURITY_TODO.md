# Security Hardening Status

Last updated: 2026-12-09.

HttpOnly `gca_session` cookie auth is implemented and the JWT is no longer stored
in `localStorage`. Priority 1 and Priority 2 items are applied in code; the
remaining work is operational (production migration, env, credential rotation).

---

## Priority 1 - applied

### 1. CSRF protection (DONE)
- Cookie defaults to `SameSite=Lax`; `httpOnly` and `secure` in production.
- `SameSite=Lax` blocks cookies on cross-site POST/PATCH/DELETE requests.
- `GCA-Backend/middleware/csrfProtection.js` additionally rejects state-changing
  requests whose `Origin`/`Referer` is not the configured frontend origin or the
  API's own origin. Requests without either header (curl/server-to-server) are
  allowed, matching the CORS policy.
- `server.js` sets `trust proxy = 1` and wires the middleware before routes.
- Deploy same-site (same registrable domain). If the deployment is truly
  cross-site, `Lax` will break the cookie and a CSRF token is required instead.
- Never use `GET` for state changes.

### 2. Rate limiting (DONE)
- `express-rate-limit` in `GCA-Backend/middleware/rateLimiters.js`.
- Login: 30/15 min per IP + 10/15 min per email (successful logins not counted).
- Password reset: 5 send / 10 verify / 10 submit per 15 min.
- Email verification: 5 request / 10 verify per 15 min.
- Account activation: 10/15 min. Teacher registration: 5/15 min.
- Uses the in-memory store. On serverless/multi-instance hosting this is
  per-instance; use a shared store (Redis/Upstash) for stronger guarantees.

### 3. Leaked test credentials (ACTION REQUIRED)
- `functions/passwordHashing.js` source is clean.
- The old comment remains in git history and named these accounts:
  - `parent@gmail.com` (exists, disabled)
  - `teacher@gmail.com` (exists, disabled)
  - `admin@gmail.com` (exists, **active**)
- Rotate these accounts on every environment. Rewriting git history is optional;
  rotation is what removes the exposure.

### 4. Session revocation (DONE, migration required)
- `user_accounts.token_version` is checked on every request that carries a `tv`
  claim; password resets bump it.
- Run once per database:
  ```sql
  ALTER TABLE user_accounts ADD COLUMN token_version INT NOT NULL DEFAULT 0;
  ```
  (or `npm run migrate:token-version` from `GCA-Backend`).
- Tokens issued before the column existed remain valid until their 1-hour expiry.

---

## Priority 2 - applied

### 5. Validate the session on app load (DONE)
- `GET /api/auth/me` returns the current user from the cookie.
- `src/Components/SessionValidator.jsx` refreshes the persisted user on load and
  signs out only on an explicit `401`. Persisted `user` is now a UI hint.
- Network errors do not log the user out.

### 6. Security headers / CSP (DONE)
- `helmet` enabled in `server.js`: CSP, HSTS, `X-Frame-Options`,
  `X-Content-Type-Options`, `Referrer-Policy`, etc.
- `Cross-Origin-Resource-Policy` is `cross-origin` so uploaded/static assets can
  still be embedded by the frontend.

### 7. Route authorization audit (DONE)
- All sensitive routes use `authenticate` + `authorize(<role>)`.
- Fixed: `GET /api/user-accounts` was public and is now admin-only.
- Public by design: landing-page reads (homepage, tuition, payments, academics
  grade levels, transportation, FAQs public, school information), pre-enrollment
  application, guest inquiry, registration/activation/verification, login.
- Frontend route guards are UX only; the backend enforces auth.

### 8. Input validation and error messages (DONE)
- `express.json` / `express.urlencoded` limited to 1 MB.
- Login body validated for type, length, and email format.
- Multer: explicit MIME allowlists, `files: 1`, 20 MB images / 100 MB videos.
- Global error handler returns generic messages for 5xx and never sends stack
  traces; all controller 500 responses no longer echo `error.message`.
- Login errors are generic to avoid account enumeration.

### 9. Bearer-token fallback (REMOVED)
- `authMiddleware.js` now reads the HttpOnly cookie only.

### 10. Cookie hardening (DONE)
- Production uses `__Host-gca_session` when `COOKIE_SECURE` is true and
  `COOKIE_DOMAIN` is unset. The `__Host-` prefix forces `Secure`, `Path=/`, and
  forbids `Domain`, so sibling subdomains cannot overwrite the cookie.
- `COOKIE_DOMAIN` is still supported for explicitly cross-subdomain setups, but
  it defeats the host-only guarantee; leave it unset.
- bcrypt cost raised from 10 to 12. Existing hashes keep verifying.

### 11. Dependency hygiene (DONE, residual)
- `npm audit fix` applied on both repos.
- Frontend: only `xlsx` remains (no fix available upstream).
- Backend: only `cloudinary` remains (`npm audit fix --force` would install a
  breaking major via `multer-storage-cloudinary`); review before upgrading.

---

## Deployment checklist

1. Run the `token_version` migration on the production database.
2. Backend env: `COOKIE_SAME_SITE=lax` (or unset), `COOKIE_SECURE=true`, exact
   `FRONTEND_URL`, and **no** `COOKIE_DOMAIN`.
3. Restart/redeploy the backend, then the frontend.
4. Expect existing sessions to be invalidated (cookie name change to
   `__Host-gca_session` and new `tv` claim). Users log in again.
5. Rotate the leaked accounts listed above.
6. If hosting is multi-instance/serverless, replace the in-memory rate-limit
   store with a shared store.
7. HTTPS everywhere.

## Same-site reference

- One origin (`https://example.com` + `/api`) -> no CORS, `Lax`/`Strict`.
- Subdomains (`app.example.com` + `api.example.com`) -> same-site, CORS needed,
  `Lax` works.
- Different registrable domains (`*.vercel.app` + `*.onrender.com`) ->
  cross-site; requires `SameSite=None` + a real CSRF token.
