# Architecture Overview

Status: technical foundation. Only the health check exists; no business features yet.

## High-level architecture

```text
 Browser (trainer portal · student app)
        │  HTTPS, JSON (REST)
        ▼
 apps/web  ── React SPA (Vite build, static files)
        │
        ▼  VITE_API_BASE_URL  →  /api/v1/*
 apps/api  ── NestJS modular monolith (REST + OpenAPI)
        │  Mongoose
        ▼
 MongoDB   ── Docker Compose locally, MongoDB Atlas (likely) in production
```

- One React application serves both experiences: a desktop-first trainer portal and a
  mobile-first student experience. They will be separate route branches with separate layouts.
- One NestJS application exposes a versioned REST API (`/api/v1`) documented with OpenAPI.
- One MongoDB database.

## Monorepo organization

pnpm workspaces in a single Git repository:

| Package       | Path              | Role                                                     |
| ------------- | ----------------- | -------------------------------------------------------- |
| `@ptm/web`    | `apps/web`        | React SPA                                                |
| `@ptm/api`    | `apps/api`        | NestJS API                                               |
| `@ptm/shared` | `packages/shared` | Framework-independent TypeScript contracts and constants |

- `@ptm/shared` is compiled to `dist/` (ESM + declarations) and consumed through its
  `exports`. It is built on `pnpm install` (root `prepare` script) and watched by `pnpm dev`.
  It must not depend on NestJS, Mongoose, React or any runtime framework.
- `tsconfig.base.json` holds the strict compiler options every package extends.
- A single `eslint.config.js` and `.prettierrc` at the root apply to the whole workspace.
- Root scripts drive every package (`pnpm --recursive`, which respects dependency order).
- No Nx or Turborepo: the workspace is small and pnpm's topological ordering is enough. Revisit
  when build times or task caching become a real problem.

## Frontend architecture (`apps/web`)

- **Vite 8 + React 19 + TypeScript (strict).**
- **Routing:** React Router 8 in data-router mode (`createBrowserRouter`). The route tree lives
  in `src/routes/routes.tsx` and is reused by tests with `createMemoryRouter`.
- **Server state:** TanStack Query. All server data goes through query/mutation hooks; no
  global client-state library is introduced until there is a need.
- **API access:** `src/lib/api-client.ts` is the only place that calls `fetch`. It prefixes
  `VITE_API_BASE_URL`, sets JSON headers and turns non-2xx responses into `ApiError` (status +
  parsed body). Feature code wraps it in typed functions (`features/<feature>/api.ts`) and hooks.
- **Styling and UI:** Tailwind CSS 4 (Vite plugin, CSS-first config in `src/index.css`) and
  shadcn/ui. Theme tokens are CSS variables (dark first, light supported); shadcn components are
  copied into `src/components/ui`, restyled and owned by us. See
  [docs/design/ui-foundation.md](../design/ui-foundation.md).
- **Shells:** `RootLayout` (public and internal pages), `CoachLayout` (`/coach/*`, sidebar,
  desktop-first) and `StudentLayout` (`/student/*`, bottom tab bar, mobile-first). The internal
  showcase `/dev/ui` is only registered in development builds and is lazy-loaded.
- **Structure:** feature-oriented.
  - `features/<feature>/` — API functions, hooks and components of one feature.
  - `pages/` — route-level components that compose features.
  - `layouts/` — shells with navigation: root, Coach Portal, Student App.
  - `components/ui/` — generic, reusable UI primitives (shadcn/ui based).
  - `components/` — app-wide patterns built from primitives (page header, section, stat card,
    list, empty state, theme toggle).
  - `lib/` — framework-level utilities (API client, env, `cn`).
  - `app/` — application root and providers.
  - Directories such as `hooks/` are created when the first shared hook appears.
- **Environment:** `src/lib/env.ts` validates `VITE_*` variables at startup.

## Backend architecture (`apps/api`)

- **NestJS 12, ESM-only.** The package is `"type": "module"`, compiled with `tsc` (`nest build`)
  using `module: nodenext`, so relative imports use `.js` extensions.
- **Modular monolith.** Each business domain will be one Nest module under `src/modules/<domain>`
  containing its controller(s), service(s), DTOs and Mongoose schemas. Modules communicate
  through exported services, never by reaching into another module's schemas. Potential
  domains: auth, users, coaches, students, exercises, training programs, workout sessions,
  progress, questionnaires, communication, AI assistance, billing.
- **Layering inside a module:** controllers handle HTTP (DTOs, status codes, Swagger); services
  hold business logic and do not depend on HTTP types; persistence goes through Mongoose models
  injected into services.
- **Configuration:** `@nestjs/config` with a class-validator schema
  (`src/config/env.validation.ts`). Invalid configuration stops the process at startup.
  Code reads configuration through a typed `ConfigService<EnvironmentVariables, true>`.
- **HTTP setup** (`src/app.setup.ts`, shared by `main.ts` and e2e tests): global prefix
  `/api/v1`, global `ValidationPipe` (`whitelist`, `forbidNonWhitelisted`, `transform`),
  explicit CORS allow-list from `CORS_ORIGINS`, shutdown hooks.
- **Errors:** NestJS built-in `HttpException` hierarchy and the default exception filter, which
  return `{ statusCode, message, error }`. Throw the specific exception
  (`NotFoundException`, `ServiceUnavailableException`, ...). Unexpected errors become 500s and
  are logged by Nest. A custom filter will only be added if a different error format is needed.
- **Logging:** Nest `ConsoleLogger`, minimum level from `LOG_LEVEL`. Structured (JSON) logging
  is deferred until there is a log platform to send it to.
- **API documentation:** Swagger UI at `/api/docs` (JSON at `/api/docs-json`) when
  `SWAGGER_ENABLED` (default: on outside production).
- **Graceful shutdown:** `enableShutdownHooks()` closes the HTTP server and the Mongoose
  connection on `SIGTERM` / `SIGINT`.
- **Health:** `GET /api/v1/health` (liveness: the process answers) and
  `GET /api/v1/health/ready` (readiness: pings MongoDB with a 2 s timeout, `503` with
  `checks.database = "down"` when unreachable). Implemented directly on the Mongoose connection
  rather than with `@nestjs/terminus`, which is not worth a dependency for one check.

## Database strategy

- MongoDB with Mongoose through `@nestjs/mongoose`. Schemas belong to the module that owns
  the data.
- **Multi-tenancy (future):** shared database, shared collections, with a tenant key (the
  trainer / coaching business) on every tenant-owned document, indexed, and enforced in the
  service/repository layer from the authenticated context — never from client input. This will
  be designed together with authentication; nothing is implemented yet.
- Sensitive student data (health information, physical limitations) will need explicit access
  rules, minimal exposure in API responses and logs, and encryption at rest (Atlas provides it).
- Schema evolution: rely on Mongoose defaults and backward-compatible changes; introduce a
  migration tool only when a data migration is actually needed.

## Local development infrastructure

- MongoDB 8 runs in Docker Compose (`docker-compose.yml`): named volume `mongodb-data`,
  development root credentials from the root `.env`, `mongosh` ping health check, port bound
  to `127.0.0.1` by default.
- API and web run directly on the host via pnpm for fast reload and simple debugging.
- Every server binds to `127.0.0.1` by default. On the remote homelab, developers use SSH port
  forwarding (see README) instead of exposing ports.

## Potential production infrastructure (not implemented)

- Web: static build on a CDN-backed host.
- API: a container on a managed platform, behind HTTPS, health checks wired to
  `/api/v1/health` (liveness) and `/api/v1/health/ready` (readiness).
- Database: MongoDB Atlas, private networking or IP allow-list, backups.
- Secrets in the platform's secret manager, never in the repository.

## Key decisions and rationale

| Decision                                 | Rationale                                                                                                                                                                                 |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| pnpm workspaces without Nx/Turborepo     | Three packages; native topological scripts suffice.                                                                                                                                       |
| Node.js 24 LTS                           | Active LTS (supported to April 2028); required by the current toolchain.                                                                                                                  |
| TypeScript 6.0, not 7.0                  | TS 7 (native compiler) is not yet supported by typescript-eslint, the Nest CLI or the Nest schematics; 6.0 is the newest version all of them support.                                     |
| NestJS 12 (ESM)                          | Current major. Starting on ESM avoids a later CommonJS→ESM migration.                                                                                                                     |
| Vitest instead of Jest for the API       | NestJS 12 is ESM-only. Jest still needs experimental VM modules for ESM, while Vitest runs it natively and is the NestJS 12 starter default. It also gives the repo a single test runner. |
| Shared package compiled to `dist`        | Lets the API (`tsc`, nodenext) and the web (Vite) consume it the same way without path hacks.                                                                                             |
| Health check without `@nestjs/terminus`  | One check; an explicit ping is clearer than a framework.                                                                                                                                  |
| Env validation with class-validator      | Already a dependency for DTOs; no second validation library.                                                                                                                              |
| Single React app for trainer and student | Shared auth, API client and components; split later only if bundle size or deployment needs justify it.                                                                                   |
| Explicit CORS allow-list                 | No wildcard origins, even in development.                                                                                                                                                 |
| Hand-written shared contracts for now    | Few endpoints. Revisit OpenAPI-based client generation once the API surface grows.                                                                                                        |
| `@scarf/scarf` install script denied     | It is telemetry pulled in by Swagger UI; dependency build scripts are deny-by-default.                                                                                                    |

## Deferred decisions

- Authentication and authorization (provider vs. self-hosted, session vs. token).
- Multi-tenancy enforcement mechanism.
- OpenAPI client generation for the web app.
- PWA (offline logging, installability).
- Splitting the trainer and student experiences into separate apps or bundles.
- Production hosting, observability, structured logging, error tracking.
- Security middleware (`helmet`, rate limiting) — to add before the first public deployment.
- Internationalization.
- AI provider, SDK and data pipeline.
- Billing provider.
