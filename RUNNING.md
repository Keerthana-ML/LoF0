# Campus Lost & Found — Running Guide

## Prerequisites
- Node.js (v20+ recommended)
- npm

## 1. Install Dependencies
```bash
npm install
```

## 2. Environment Variables
Copy `.env.example` to `.env` (never commit `.env`):
- `DATABASE_URL` — Local SQLite file (`"file:./dev.db"`). Portable to PostgreSQL later by changing provider & URL in `prisma/schema.prisma`.
- `COLLEGE_NAME` — Display name of your college (e.g. `"Campus College"`).
- `COLLEGE_EMAIL_DOMAIN` — Allowed student email domain (default placeholder: `"student.example.edu"`).
- `SESSION_SECRET` — Long random secret (32+ chars) used to HMAC-hash session tokens and OTPs.
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` — Optional SMTP settings (e.g. Gmail App Password). When omitted, OTP codes log to the server terminal.
- `DEV_SHOW_OTP` — Set `"true"` in development to also display the 6-digit OTP banner on `/verify-email` and `/reset-password` (never shown in production).

### Changing `COLLEGE_EMAIL_DOMAIN`
1. Open `.env` and update `COLLEGE_EMAIL_DOMAIN="yourcollege.edu"`.
2. Re-seed the college record:
   ```bash
   npm run db:seed
   ```
3. Restart the server (`Ctrl+C`, then `npm run dev -- --hostname 0.0.0.0`).

## 3. Database Migration & Seed
```bash
npm run db:migrate
npm run db:seed
```
To reset the local SQLite database and re-seed:
```bash
npm run db:reset
```

## 4. Development Server
To run locally on your machine and allow phones on the same Wi-Fi to connect:
```bash
npm run dev -- --hostname 0.0.0.0
```
- **Local URL:** http://localhost:3000
- **Phone / LAN URL (same Wi-Fi):** http://10.86.114.39:3000 (or `http://<your-local-ip>:3000`)

## 5. Checks & Auth Verification
```bash
npx tsc --noEmit
npm run lint
npm run build
node scripts/test-auth.mjs
```

## Completed Phases
- **Phase 1 — Project Foundation & Public Landing Page (Completed):**
  - Next.js App Router, TypeScript, Tailwind CSS v4 theme tokens, Framer Motion, Google Fonts (`Poppins` & `Inter`)
  - Modular folder structure, sticky navbar, hero with 3D clay SVG illustration, continuous 45s 7-scene animated campus film, How It Works, Privacy & Trust, Benefits, Community Impact, Final CTA, Footer, and public info pages (`/about`, `/contact`, `/privacy`, `/terms`)
- **Phase 2 — Database Foundation & Student Authentication (Completed):**
  - Complete 18-model portable Prisma schema + SQLite migration & `CollegeSettings` seed
  - College-email-only student registration (`/register`), 6-digit hashed OTP verification (`/verify-email`) with 10-min expiry, 5-attempt limit, 60s resend cooldown, and dev-only OTP fallback
  - Login (`/login`), logout, forgot/reset password (`/forgot-password`, `/reset-password`) with session invalidation, `bcryptjs` (cost 12) password hashing, httpOnly `SameSite=Lax` hashed sessions, CSRF origin verification, in-memory rate limiting, `ActivityLog`, and server-protected `/dashboard`

## Upcoming Phases
- **Phase 3:** Student lost/found item reporting, matching, private verification Q&A, handovers, and admin/security desk moderation
