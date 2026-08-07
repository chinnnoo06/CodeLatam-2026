# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the dev server with hot reload (`nodemon` + `ts-node`, `NODE_ENV=development`).
- `npm run build` — compile TypeScript to `dist/` via `tsc`.
- `npm start` — run the compiled build (`dist/index.js`, `NODE_ENV=production`).
- There is **no test runner configured** (`npm test` exits with an error). Do not assume a test framework exists.

Entry point is `src/index.ts` (boots the HTTP server); the Express app and DB bootstrap live in `src/server.ts`.

## Environment

Requires a `.env` file (not committed). Variables consumed across the app:
- `DATABASE_URL` — Postgres connection string. **Required**; `src/config/db.ts` throws on startup if missing.
- `SECRET_KEY` — JWT signing secret.
- `FRONTEND_URL`, `PORT`, `UPLOADS_PATH` (defaults to `src/uploads`).
- `NODE_ENV` — switches Sequelize model loading between `.ts` (dev) and `.js` (prod), so the build must run before `npm start`.

Centralize new env access in `src/config/env.ts` rather than reading `process.env` ad hoc.

## Architecture

This is a Node.js / Express 5 / TypeScript REST API for a job-and-social platform (candidates, companies, publications, vacancies, chat, follows, notifications, suggestions). Persistence is Postgres via **`sequelize-typescript`** (decorator-based models). The app is in Spanish — error messages, comments, and response bodies are Spanish; match that convention.

### Domain organization

Every layer is grouped by **domain** rather than flat files. The four top-level domains are `user`, `publication`, `social`, and `vacancy`; `auth`, `admin`, and `catalog` live at each layer's root. The same domain subfolders repeat across layers, so a feature spans matching folders — e.g. publications touch `controllers/publication/`, `services/publication/`, `repositories/publication/`, `models/publication/`, `middlewares/publication/`, `types/publication/`, and `types/express/publication/`. Mirror this structure when adding a feature; don't reintroduce flat top-level files.

Nested subdomains exist where a domain has sub-features, e.g. `models/social/` splits into `notification/`, `socialChat/`, `suggestions/`; `models/vacancy/vacancyApplication/applicationChat/`; `models/publication/comment/`; `models/user/candidate/`.

### Layered request flow

Every feature follows a strict one-directional layering. When adding or tracing an endpoint, expect all of these:

```
routes → middlewares (auth + validation) → controller → service → repository → Sequelize model
```

- **Routes** (`src/routes/**/*.routes.ts`) — mounted in `src/server.ts` under `/api/<domain>`. Domains that map to a DB entity are mounted in **plural** (`/api/users`, `/api/candidates`, `/api/companies`, `/api/follows`, `/api/publications`, `/api/vacancies`, `/api/social-chats`, `/api/notifications`); action/namespace domains stay singular (`/api/auth`, `/api/catalog`, `/api/admin`). Each route declares its full middleware chain inline: `auth([...roles])`, then `express-validator` `param`/`body`/`query` checks, then `handleInputErrors`, then domain validation middlewares, then the controller method. Route ordering matters: list/collection routes go above parameterized `:id` routes (see comments like `LISTADOS (SIEMPRE ARRIBA)` / `CRUD INDIVIDUAL (SIEMPRE AL FINAL)`).
- **Controllers** (`src/controllers/**`) — static-method classes (e.g. `PublicationController.createPublication`). They only read from `req`, call one service, and shape the HTTP response. Always wrap the service call in `try/catch` and forward errors with `next(error)` — never handle business logic or DB access here.
- **Services** (`src/services/**`) — static-method classes holding business logic. They orchestrate repositories, own Sequelize **transactions** (`db.transaction()` with explicit `commit`/`rollback`), throw `HttpError` for expected failures, and handle file cleanup on failure (`deleteAllUploadedFiles`).
- **Repositories** (`src/repositories/**`) — plain exported objects (e.g. `publicationRepository`) wrapping all Sequelize queries. This is the **only** layer that touches models directly. Pass an optional `transaction` through to queries that participate in a service transaction.
- **Models** (`src/models/**/*.ts`) — `sequelize-typescript` decorator classes, auto-discovered by glob in `src/config/db.ts` (do not register them manually). `db.sync()` runs on startup — there are no migration files.

### Cross-cutting conventions

- **Errors:** Throw `new HttpError(statusCode, message)` (`src/utils/error.ts`) anywhere below the controller. The global `errorHandler` (`src/middlewares/error.ts`, registered last in `server.ts`) converts `HttpError` to its status code and everything else to a 500. Controllers funnel errors to it via `next(error)`.
- **Auth:** `auth(allowedRoles)` (`src/middlewares/auth.ts`) reads the JWT from a `token` cookie or `Authorization: Bearer` header, verifies it, loads the user, enforces roles, and attaches `req.user` (`{ id, role }`). Roles are `'candidate' | 'company'` (plus admin). `requireRoleEntity(roles)` goes a step further and loads the full `Candidate`/`Company` entity onto `req.candidate` / `req.company`.
- **Request augmentation / typed requests:** Domain middlewares attach loaded resources to `req` (`req.user`, `req.candidate`, `req.company`, `req.publication`, etc.). Typed request shapes live under `src/types/express/<domain>/` (e.g. `types/express/publication/publication.ts` → `RequestWithUserAndPublication`), built on the generic `Req<P, ResB, ReqB, Q>` helper in `src/types/express/common.ts`. Use these interfaces in controller signatures. (Note: the old single `src/types/express/request.ts` no longer exists.)
- **Validation:** Two stages — `express-validator` chains in the route plus `handleInputErrors` (in `src/middlewares/reqValidation.ts`) for input shape, then domain middlewares (e.g. `validatePublicationExists`, `validateHasAccessToPublication`) that load resources / enforce ownership and attach them to `req`.
- **Types:** `src/types/<domain>/` holds `.dto.ts` and `.type.ts`; enums live in `src/types/enums/` (e.g. `notification.enum.ts`, `vacancy.enum.ts`). Follow this three-bucket rule when placing a type:
  - `.dto.ts` — **only shapes that cross the API boundary from the client** (request `body`/`params`/`query`). Everything in a `.dto` is untrusted input to be validated. E.g. `PublicationDto`, `UpdateNotificationPreferencesDto`.
  - `.type.ts` — **internal domain types**: payloads the service builds itself (not from the client, e.g. `CreateNotification` for inserting a row), query result shapes (`...Query`), and any type reused across service/repository. Response shapes returned to the client also live here.
  - `.enum.ts` — enums.

  Do **not** put internally-generated payloads in `.dto.ts` just because they feed a repository create — if the client didn't send it, it's a `.type`, not a DTO.
- **Pagination:** Cursor-based. Repositories fetch `limit + 1` rows; services compute `hasMore` and `nextCursor` by slicing off the extra row. Some endpoints use composite cursors (`cursorId` + `cursorScore`, which must be sent together).
- **File uploads:** `multer` (`src/middlewares/uploads.ts`) handles multipart uploads; `converToWebP` (`src/middlewares/convertToWebp.ts`, `sharp`) normalizes images. Files are served statically from `/uploads`. Services are responsible for deleting orphaned files on transaction rollback.
- **Background jobs:** `node-cron` jobs in `src/jobs/` are started from `connectDB()` in `server.ts` after the DB connects: `cleanTokens.job.ts`, plus `buildCandidateSuggestions.job.ts` and `buildTopCompanies.job.ts`, which run raw SQL (`db.query`, `QueryTypes`) inside a transaction to rebuild the materialized `SuggestedCandidate` / `TopCompanyByVacancies` ranking tables.
- **Scoring constants:** Feed/ranking weights (comment, publication, bucket thresholds) are centralized in `src/utils/constants.ts` — reuse these instead of hardcoding.
- **Email:** `nodemailer` config in `src/config/nodemailer.ts`; templates/senders in `src/emails/`.
- **Query helpers:** Reusable Sequelize `where`/`order` builders live in `src/utils/db/` (e.g. `buildCandidateSearchCondition`, `buildRootUserSearchOrder`, `buildSocialChatSearchCondition`) — prefer extending these over inlining complex search clauses in repositories.
