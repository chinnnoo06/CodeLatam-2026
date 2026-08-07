# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server on http://localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

To add a shadcn component:
```bash
npx shadcn@latest add <component>
```

## Environment Variables

```
API_URL=http://localhost:4000/api          # Express backend (server-only)
NEXT_PUBLIC_API_URL=http://localhost:4000  # Express backend (client-accessible)
NEXT_PUBLIC_DOMAIN=http://localhost:3000   # This app's origin (used as Origin header in backend requests)
```

## Architecture

**Stack**: Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · TanStack React Query · Zustand · Zod · next-intl · react-hook-form · shadcn/radix-ui · Framer Motion · GSAP

### Routing Structure

All routes live under `src/app/[locale]/` for i18n support (locales: `es`, `en`; default: `es`). Three route groups partition by auth state:

- `(public)/` — unauthenticated landing pages
- `(auth)/` — login, register, forgot-password, etc.
- `(app)/` — authenticated app pages; the layout calls `verifySession()` server-side and redirects unauthenticated users

The `(app)` layout also uses a **parallel route** `@modal/` for modal-style navigation. Intercepting routes like `(.)publication/[publicId]` and `(.)vacancy/[slug]` render pages as modals when navigated client-side, but as full pages on direct URL access.

### Authentication Flow

Session = JWT stored in an HTTP-only cookie named `token`.

**Server-side**: `verifySession()` in `src/services/server/auth/dal.ts` reads the cookie, calls the Express backend to validate it, and returns a typed session (`SessionCandidate | SessionCompany | SessionAdmin`). It redirects to `/` on failure. It is React `cache()`-memoized per request. All protected server components and API routes call it.

**Client-side**: The `(app)` layout renders `<AuthHydrator>` — a client component that populates the Zustand `authStore` from the server-fetched session data.

Three roles: `candidate`, `company`, `admin`. Admin users are redirected to `/admin`; unverified companies (RFC not verified) are redirected to `/unverified-rfc-company`.

Logout: `src/actions/auth/logout-action.ts` (Server Action) deletes the cookie and calls `resetAllStores()`.

### Data Fetching Pattern

There are two distinct service layers:

1. **`src/services/server/*.service.ts`** — Used by Server Components and API Route Handlers. Call the Express backend directly using `process.env.API_URL`, attach the JWT via `getToken()`, and validate responses with Zod schemas. These files are server-only.

2. **`src/services/client/*.service.ts`** — Used by Client Components via TanStack React Query hooks. They call Next.js internal API routes (`/api/...`), not the Express backend directly.

**`src/app/api/`** routes act as a proxy layer: they call `verifySession()`, attach the token, forward the request to Express, and validate the response with Zod before returning it. This keeps the JWT off the client and centralizes validation.

Segment naming mirrors the Express API: domains backed by a DB entity are **plural** (`/api/users`, `/api/follows`, `/api/publications`, `/api/vacancies`, `/api/social-chats`, `/api/notifications`), while action/namespace domains stay singular (`/api/catalog`). Keep both sides in sync when adding a route.

### State Management (Zustand)

All stores are in `src/stores/`. Key stores:

- `authStore` — current user session (`candidate | company | null`, `role`)
- `publicationInteractionStore` — per-publication like/favorite/comment state keyed by `publicId`
- `vacancyInteractionStore` — per-vacancy interaction state
- `commentInteractionStore` — comment interaction state
- `profileStatsStore` — profile publication/follower counts
- `addVacancyFormStore`, `registerCandidateFormStore`, `registerCompanyFormStore` — multi-step form state

`resetAllStores()` in `src/stores/resetStores.ts` clears every store at once (called on logout).

### Schemas (Zod)

All data shapes are defined with Zod in `src/schemas/`, organized by domain (`auth/`, `candidate/`, `company/`, `publication/`, `vacancy/`, `follow/`, `catalog/`, etc.). Each domain typically has:
- `*.schema.ts` — base entity schema + TypeScript type inference
- `*.form.schema.ts` — form input validation schema
- `*.response.schema.ts` — API response validation schema

Types are inferred from schemas (`z.infer<typeof FooSchema>`), not written separately.

### i18n

`next-intl` handles localization. The locale segment is the first URL segment. Navigation utilities (locale-aware `Link`, `useRouter`, `redirect`, `usePathname`) come from `src/lib/I18n/navigation.ts` — always use these instead of the Next.js equivalents. Translation messages live in `src/app/messages/{es,en}.json`.

### Custom Hooks Pattern

Domain hooks in `src/hooks/{publication,vacancy}/` wrap Server Actions and React Query together, returning `{ loading, error, success }` objects for each operation. UI hooks in `src/hooks/ui/` handle presentation concerns (modal presence, body scroll lock, header behavior, draggable modals).

### Path Alias

`@/*` maps to `src/*` (configured in `tsconfig.json`).
