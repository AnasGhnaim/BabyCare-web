# BabyCare Web — Project Guide

Admin web dashboard for **BabyCare**, a multi-tenant SaaS for children's nurseries (daycares) in Jordan.

This repo is the **web frontend only**. Sibling repos:
- `babycare-api` — NestJS + PostgreSQL + Prisma (REST, OpenAPI). Not built yet.
- `babycare-mobile` — Expo (React Native) app for teachers and parents.

Until the API exists, all data comes from typed mocks behind a service layer (see Architecture).

## Roles served by this app
| Role | Routes | Scope |
|---|---|---|
| `SUPER_ADMIN` (platform owner) | `/platform/*` | All nurseries, plans, subscriptions, payments. Sees counts/stats only — never child activity data or photos. |
| `NURSERY_ADMIN` | `/dashboard/*` | One nursery: children, staff, rooms, attendance, reports, subscription. |

Teachers and parents use the mobile app — never build screens for them here.

Nurseries are onboarded **only by the super admin**: create nursery → choose plan + subscription → invite owner by email (+ contact phone) → owner creates an account with that email and a password, and becomes NURSERY_ADMIN.

## Tech stack (do not swap without asking)
- React 18 + TypeScript (strict) + Vite
- Tailwind CSS + shadcn/ui
- React Router v6 (nested layouts, route guards)
- TanStack Query (all server state), TanStack Table (all tables)
- Zustand only for client state (auth session, UI prefs)
- react-hook-form + zod (every form)
- axios http client (`VITE_API_URL`, auth token interceptor)
- i18next + react-i18next — Arabic (default, RTL) + English (LTR)
- lucide-react, date-fns (+ date-fns-tz), sonner, recharts
- pnpm

## Architecture
```
src/
  app/          router.tsx, providers.tsx, layouts/ (AuthLayout, PlatformLayout, DashboardLayout), guards/
  features/
    <feature>/
      api.ts        # functions: getX, createX... (mock now, real API later)
      hooks.ts      # TanStack Query hooks wrapping api.ts + query keys
      types.ts      # zod schemas + z.infer types
      components/
      pages/
  components/
    ui/         # shadcn (generated — don't hand-edit unless needed)
    common/     # DataTable, PageHeader, StatCard, StatusBadge, ActivityBadge, EmptyState, ErrorState, ConfirmDialog, PhoneInput
  lib/          http.ts, query-client.ts, i18n.ts, format.ts, utils.ts
  mocks/        seed data + in-memory db + delay helper
  locales/      ar.json, en.json
```

### Hard rules
1. **Components never import from `mocks/`.** Data flows `mocks → features/*/api.ts → hooks.ts → components`. Swapping to the real API must be a change inside `api.ts` only.
2. **Mutations invalidate the right query keys** — keep keys in a `xKeys` factory per feature.
3. **No hardcoded UI strings.** Everything through `t()`; add keys to both `ar.json` and `en.json`.
4. **RTL-safe styling only:** use logical classes (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`). Never `ml-`, `mr-`, `pl-`, `pr-`, `left-`, `right-`, `text-left`. Flip directional icons (chevrons, arrows) in RTL.
5. **Every list/page handles loading (skeleton), empty, and error (with retry) states.**
6. **Destructive actions** (suspend, deactivate, delete) require a ConfirmDialog.
7. **Forms:** zod schema in `types.ts`, shared between form and api layer. Show field errors inline.
8. Money is **JOD** with 3 decimals (`1.000 JD`). Phone numbers are Jordanian `+962 7X XXX XXXX`.
9. Dates/times display in the **nursery's timezone** (default `Asia/Amman`), formatted per locale.
10. Keep components small; extract once a file passes ~200 lines.

## Design system — "premium, calm, elegant" (not childish)
Font: **IBM Plex Sans Arabic** (Arabic + Latin). Rounded-xl cards, subtle borders over heavy shadows, generous whitespace.

Define as shadcn CSS variables (light mode for now):
| Token | Hex |
|---|---|
| primary | `#2F6B5E` (hover `#245349`) |
| primary-foreground | `#FFFFFF` |
| primary tint | `#E6F0EC` |
| accent (premium highlights, plan badges) | `#C9A66B` |
| secondary / soft | `#F5E6E0` |
| background | `#FAF8F5` |
| card | `#FFFFFF` |
| border / input | `#E8E3DB` |
| foreground | `#1F2A2E` |
| muted-foreground | `#6B7672` |
| success | `#3F8F6B` |
| warning | `#D99A3D` |
| destructive | `#C8553D` |
| info | `#4A7FA7` |

Activity colors (shared with mobile): FEEDING `#5B8DB8`, SLEEP `#8B7FB8`, DIAPER `#C9A66B`, MEAL `#D9895B`, HEALTH `#C8553D`, MEDICATION `#B5557A`, PHOTO `#2F6B5E`, ATTENDANCE `#3F8F6B`.

Subscription status badges: ACTIVE → success, GRACE → warning, SUSPENDED → destructive.

## Data model (mirror these names; the API will use them)
- `Plan` { id, name, priceMonthly, priceYearly, maxChildren, maxStaff }
- `Nursery` { id, name, logoUrl, primaryColor, accentColor, phone, address, city, timezone, status: ACTIVE|SUSPENDED, createdAt }
  - Branding is set by the super admin (create wizard step + "Edit branding"). Logo: PNG/JPG/WebP ≤ 2 MB. Colors are `#rrggbb`, BabyCare's by default; `primaryColor` must reach 4.5:1 contrast on white. The nursery dashboard repaints its tokens with them (`useBrandTheme`); the platform stays in BabyCare colors.
- `Subscription` { id, nurseryId, planId, interval: MONTHLY|YEARLY, status: ACTIVE|GRACE|SUSPENDED, periodStart, periodEnd }
- `Payment` { id, subscriptionId, nurseryId, amount, invoiceNo, paidAt, note }
- `User` { id, email, phone, name, locale, platformRole: NONE|SUPER_ADMIN } — email is the sign-in (unique, lower-case); phone is contact only. Passwords live only in the API (hashed).
- `NurseryMember` { id, nurseryId, userId, role: ADMIN|TEACHER, active }
- `TeacherProfile` { memberId, firstName, lastName, birthDate, degree, degreeFile: { name, size, type, url } | null (PDF/JPG/PNG ≤ 5 MB), address, medicalNotes, roomId } — teachers only, entered by the admin in "Add teacher" (the teacher is a member before they create their account).
- `Invitation` { id, nurseryId, email, phone, role: ADMIN|TEACHER|PARENT, childId?, expiresAt, acceptedAt, invitedBy }
- `Room` { id, nurseryId, name, capacity }
- `Child` { id, nurseryId, roomId, name, birthDate, photoUrl, allergies, medicalNotes, feedingInstructions, photoConsent, archivedAt }
  - Children are archived, never deleted: archived children leave lists, rooms and plan counts but keep their records; they are read-only until restored. A child who is checked in can't be archived.
- `ChildGuardian` { childId, userId, relation, isPrimary }
- `TeacherAssignment` { childId, memberId, kind: PRIMARY|BACKUP }
- `AuthorizedPickup` { id, childId, name, relation, phone, removedAt } — soft-removed so attendance history keeps the name.
- `Attendance` { id, childId, checkInAt, checkInBy, checkOutAt, checkOutBy, pickupId, collectedByUserId }
  - Collected by a guardian (`collectedByUserId`) or an authorized pickup (`pickupId`), never both. Check-out sends `{ guardianUserId }` or `{ pickupId }`.
  - One check-in per child per day. Mistakes can be undone the same day only; earlier days are read-only.
- `Activity` { id, childId, type: FEEDING|SLEEP|DIAPER|MEAL|HEALTH|MEDICATION|PHOTO, occurredAt, endedAt, recordedAt, recordedBy, consumedMl, payload, deletedAt }
  - `payload` is a discriminated union by `type` (see `src/features/activities/types.ts`, shared with mobile). `deletedAt` is a soft delete: hide those rows everywhere.
  - "Recorded late" = `recordedAt - (endedAt ?? occurredAt) > 10 min` → show a badge (timed activities like sleep count from their end).
- `MedicationAuth` { id, childId, medication, dosage, startDate, endDate, approvedBy, revokedAt, note? }
- `Report` { id, childId, period: DAILY|WEEKLY|MONTHLY, fromDate, toDate, pdfUrl }

## Auth (mocked for now)
- Email + password for everyone. Every mock account's password is `babycare123`.
- Invited people create their account at `/signup` (email must match a pending invitation); `/forgot-password` always reports success; password change is in the user menu.
- Unknown email and wrong password give the same error (`invalidCredentials`).
- Mock users: one SUPER_ADMIN, one NURSERY_ADMIN per seeded nursery.
- After login redirect by role: SUPER_ADMIN → `/platform`, NURSERY_ADMIN → `/dashboard`.
- Dev-only role switcher in the user menu (hidden when `import.meta.env.PROD`).

## Build order
1. Scaffold, design tokens, i18n + RTL, layouts, auth + role routing
2. Super Admin: Overview, Nurseries (list / create wizard / details tabs), Plans, Payments
3. Nursery Admin: Home, Children (+ profile tabs), Staff, Rooms, Attendance, Subscription, Settings
4. Swap mocks for real API (`babycare-api` via OpenAPI codegen with orval)

## Conventions
- Commits: Conventional Commits (`feat(platform): nursery create wizard`).
- Before declaring a task done: `pnpm typecheck && pnpm lint && pnpm build` must pass, and check the page in both Arabic and English.
