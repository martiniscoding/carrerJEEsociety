# JEEsociety Careers & Recruitment Portal

A production-ready careers site and applicant tracking system for JEEsociety —
built with Next.js 15 (App Router), TypeScript, Tailwind, Prisma/PostgreSQL,
Better Auth and UploadThing.

## Stack

- **Frontend** — Next.js 15 App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons
- **Forms** — React Hook Form + Zod
- **Backend** — Server Actions + Route Handlers, Prisma ORM
- **Database** — PostgreSQL
- **Auth** — Better Auth (admin panel only — no public sign-up)
- **File storage** — UploadThing (resume + IIT ID card uploads)
- **Charts** — Recharts

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Fill in:

| Variable | Where to get it |
| --- | --- |
| `DATABASE_URL` | Your PostgreSQL instance (Supabase, Neon, Railway, RDS, etc.) |
| `BETTER_AUTH_SECRET` | `openssl rand -base64 32` |
| `BETTER_AUTH_URL` / `NEXT_PUBLIC_APP_URL` | Your app's base URL |
| `UPLOADTHING_TOKEN` | [uploadthing.com](https://uploadthing.com) dashboard → API Keys |
| `ADMIN_SEED_*` | Credentials for the first admin account |

### 3. Set up the database

```bash
npm run db:push     # push the Prisma schema to your database
npm run db:seed      # create the first admin account from ADMIN_SEED_* env vars
```

### 4. Run the app

```bash
npm run dev
```

- Careers page: `http://localhost:3000/careers`
- Application form: `http://localhost:3000/apply`
- Admin login: `http://localhost:3000/admin/login`

## Project structure

```
prisma/
  schema.prisma         # Application model + Better Auth tables
  seed.ts                # Creates the first admin account
src/
  app/
    careers/             # Public careers page
    apply/                # Public application form
    admin/
      login/              # Admin login (public)
      (dashboard)/        # Auth-protected admin panel (dashboard + applications)
    api/
      applications/       # List / detail / export route handlers
      auth/[...all]/      # Better Auth handler
      uploadthing/        # UploadThing file router
  components/
    careers/              # Hero, navbar, position cards, etc.
    apply/                 # Application form + sections
    admin/                  # Dashboard widgets, table, drawer
    ui/                      # Reusable design-system primitives
  lib/                       # Prisma client, auth, validation, constants
```

## Notes

- **Resume uploads are optional**; the IIT College ID Card is mandatory only
  when the applicant selects the **Mentor** role — enforced both client-side
  (Zod) and server-side (the `submitApplication` server action re-validates).
- **Admin accounts are not self-serve.** There is no public registration
  route — create accounts via `npm run db:seed` or directly through
  `auth.api.signUpEmail` in a script.
- **No emails are sent.** Application submission and admin status changes are
  silent — there's no confirmation email to applicants and no notification
  email to admins. Admins find new applications via the dashboard.
- **Middleware** (`src/middleware.ts`) does a fast cookie-presence check to
  redirect unauthenticated users away from `/admin/*`; the admin layout
  re-verifies the real session server-side as defense in depth.

## Deployment

This app deploys cleanly to Vercel:

1. Provision a PostgreSQL database (Vercel Postgres, Supabase, Neon, etc.)
2. Set all environment variables from `.env.example` in your Vercel project
3. Run `npm run db:push` and `npm run db:seed` against the production database
   (e.g. via `vercel env pull` + running the scripts locally, or a one-off job)
4. Deploy — `npm run build` runs `prisma generate` automatically
