# Coachboard — Personal Trainer Management Platform

> **Coachboard** is a temporary working title.

A SaaS platform for independent personal trainers to onboard students, build training
programs, follow workout performance and communicate with their students, replacing the
usual mix of spreadsheets, online forms and WhatsApp.

The trainer is the paying customer; students are the end users of the training service.
See [docs/product/vision.md](docs/product/vision.md) for the product vision and
[docs/architecture/overview.md](docs/architecture/overview.md) for the architecture.

**Status:** technical foundation only. No business features are implemented yet.

## Technology stack

| Area     | Technology                                                                                  |
| -------- | ------------------------------------------------------------------------------------------- |
| Monorepo | pnpm workspaces, TypeScript 6 (strict)                                                      |
| Web      | React 19, Vite 8, React Router 8, Tailwind CSS 4, shadcn/ui, TanStack Query 5               |
| API      | NestJS 12 (ESM), REST, Swagger / OpenAPI, Mongoose 9, class-validator, class-transformer    |
| Database | MongoDB 8 (Docker Compose locally)                                                          |
| Tooling  | ESLint 10 (typescript-eslint, type-aware), Prettier 3, Vitest 5, Testing Library, Supertest |
| CI       | GitHub Actions                                                                              |

## Repository structure

```text
.
├── apps/
│   ├── api/                 NestJS REST API
│   │   ├── src/
│   │   │   ├── config/      Environment validation
│   │   │   ├── modules/     Domain modules (health for now)
│   │   │   ├── app.module.ts
│   │   │   ├── app.setup.ts Global prefix, validation, CORS, shutdown hooks
│   │   │   └── main.ts      Bootstrap, logging, Swagger
│   │   └── test/            End-to-end tests (need MongoDB)
│   └── web/                 React single-page app
│       └── src/
│           ├── app/         App root and providers
│           ├── components/  UI patterns; ui/ holds shadcn/ui primitives
│           ├── features/    Feature modules (health for now)
│           ├── layouts/     Shells: root, Coach Portal, Student App
│           ├── lib/         API client, env, utilities
│           ├── pages/       Route-level pages
│           ├── routes/      Route tree and router
│           └── test/        Test setup and helpers
├── packages/
│   └── shared/              Framework-independent contracts shared by web and api
├── docs/
│   ├── product/vision.md
│   ├── architecture/overview.md
│   └── design/ui-foundation.md
├── .github/workflows/ci.yml
├── docker-compose.yml       Local MongoDB
├── eslint.config.js         One ESLint config for the whole workspace
├── tsconfig.base.json       Shared strict compiler options
└── CLAUDE.md                Instructions for Claude Code sessions
```

## Prerequisites

- **Node.js 24 LTS** (`>=24.11 <25`). The version is in `.nvmrc`: run `nvm use` (or `fnm use`).
- **pnpm 12.26.0**, pinned in `package.json` (`packageManager`). The easiest way to get the
  exact version is Corepack, which ships with Node 24: `corepack enable pnpm`.
- **Docker** with the Compose plugin (`docker compose version`) for the local MongoDB.
- Git.

## Local development setup

```bash
git clone https://github.com/Alejoboga20/personal-trainer-management-platform.git
cd personal-trainer-management-platform

nvm use                      # Node 24
corepack enable pnpm         # pnpm version from package.json

# Environment files (development defaults, no real secrets)
cp .env.example .env                     # Docker Compose (MongoDB credentials, port)
cp apps/api/.env.example apps/api/.env   # API
cp apps/web/.env.example apps/web/.env   # Web

pnpm install                 # also builds packages/shared
pnpm db:up                   # start MongoDB and wait until it is healthy
pnpm dev                     # shared (watch) + API + web
```

Then open:

- Web: <http://127.0.0.1:5173> — the landing page shows API and database status.
  - Coach Portal demo: <http://127.0.0.1:5173/coach>
  - Student App demo: <http://127.0.0.1:5173/student>
  - UI showcase (development only): <http://127.0.0.1:5173/dev/ui>
- API liveness: <http://127.0.0.1:3000/api/v1/health>
- API readiness: <http://127.0.0.1:3000/api/v1/health/ready>
- Swagger UI: <http://127.0.0.1:3000/api/docs> (OpenAPI JSON at `/api/docs-json`)

### Working on a remote machine (homelab over SSH)

The API, the web dev server and MongoDB all bind to `127.0.0.1` by default, so nothing is
reachable from the network. To use the browser on your laptop, forward the ports over SSH:

```bash
ssh -L 5173:127.0.0.1:5173 -L 3000:127.0.0.1:3000 user@homelab
```

and open <http://127.0.0.1:5173> locally. The browser calls the API on `127.0.0.1:3000`, which
the tunnel also forwards. Forward `27017` too if you want to use a local MongoDB GUI.

Binding to `0.0.0.0` (`HOST` in `apps/api/.env`, `DEV_HOST` in `apps/web/.env`) is possible on
a trusted network, but then also add the new web origin to `CORS_ORIGINS` and point
`VITE_API_BASE_URL` at the machine's address. Never expose MongoDB this way.

## Environment variables

Every variable is listed, with a safe development default, in the `.env.example` next to where
it is used. `.env` files are git-ignored.

### Root `.env` (Docker Compose)

| Variable              | Default            | Purpose                                         |
| --------------------- | ------------------ | ----------------------------------------------- |
| `MONGO_ROOT_USERNAME` | `ptm`              | MongoDB root user created on first start        |
| `MONGO_ROOT_PASSWORD` | `ptm_dev_password` | Its password (development only)                 |
| `MONGO_BIND_ADDRESS`  | `127.0.0.1`        | Host interface the port binds to: keep it local |
| `MONGO_PORT`          | `27017`            | Host port                                       |

The credentials only take effect when the data volume is first created. To change them later,
run `docker compose down --volumes` (this deletes the local data) and `pnpm db:up` again.

### `apps/api/.env`

Validated at startup (`src/config/env.validation.ts`): the API refuses to start with an
invalid configuration and prints which variable is wrong.

| Variable          | Default                   | Purpose                                                                   |
| ----------------- | ------------------------- | ------------------------------------------------------------------------- |
| `NODE_ENV`        | `development`             | `development`, `test` or `production`                                     |
| `HOST`            | `127.0.0.1`               | Interface the HTTP server listens on                                      |
| `PORT`            | `3000`                    | HTTP port                                                                 |
| `MONGODB_URI`     | — (required)              | MongoDB connection string; must match the root `.env`                     |
| `CORS_ORIGINS`    | none                      | Comma-separated browser origins allowed to call the API                   |
| `SWAGGER_ENABLED` | `true` outside production | Serve Swagger UI at `/api/docs`                                           |
| `LOG_LEVEL`       | `log`                     | Lowest level printed: `fatal`, `error`, `warn`, `log`, `debug`, `verbose` |

### `apps/web/.env`

| Variable            | Default                        | Purpose                                                |
| ------------------- | ------------------------------ | ------------------------------------------------------ |
| `VITE_API_BASE_URL` | `http://127.0.0.1:3000/api/v1` | API base URL, embedded in the bundle at build time     |
| `DEV_HOST`          | `127.0.0.1`                    | Vite dev server interface (not exposed to the browser) |
| `DEV_PORT`          | `5173`                         | Vite dev server port                                   |

`VITE_*` variables end up in the JavaScript sent to browsers: never put secrets in them.

## Commands

Run everything from the repository root.

| Command             | What it does                                                         |
| ------------------- | -------------------------------------------------------------------- |
| `pnpm install`      | Install dependencies and build `packages/shared`                     |
| `pnpm dev`          | Run shared (watch), API (watch) and web (HMR) together               |
| `pnpm dev:api`      | Run only the API                                                     |
| `pnpm dev:web`      | Run only the web app                                                 |
| `pnpm build`        | Build shared, API and web, in dependency order                       |
| `pnpm lint`         | ESLint across the workspace (type-aware)                             |
| `pnpm format`       | Format every file with Prettier                                      |
| `pnpm format:check` | Check formatting without writing                                     |
| `pnpm typecheck`    | `tsc --noEmit` in every package                                      |
| `pnpm test`         | Unit and component tests in every package (no database needed)       |
| `pnpm test:e2e`     | API end-to-end tests against a real MongoDB (run `pnpm db:up` first) |
| `pnpm db:up`        | Start MongoDB and wait for its health check                          |
| `pnpm db:down`      | Stop and remove the MongoDB container (data volume is kept)          |
| `pnpm db:logs`      | Follow MongoDB logs                                                  |

Commands for one package: `pnpm --filter @ptm/api <script>` (or `@ptm/web`, `@ptm/shared`).

## Testing

- **API unit tests** — Vitest, `apps/api/src/**/*.spec.ts`, next to the code. Use
  `@nestjs/testing` and mock infrastructure such as the Mongoose connection.
- **API end-to-end tests** — Vitest + Supertest, `apps/api/test/**/*.e2e-spec.ts`. They boot the
  whole application (same prefix, validation and CORS as `main.ts`) against the MongoDB in
  `MONGODB_URI`.
- **Web tests** — Vitest + React Testing Library + jsdom, `apps/web/src/**/*.test.tsx`. Render
  real routes with `renderRoute()` from `src/test/render.tsx` and mock `fetch`.

```bash
pnpm test                          # all unit/component tests
pnpm db:up && pnpm test:e2e        # API end-to-end tests
pnpm --filter @ptm/web test:watch  # watch mode for one package
```

CI (`.github/workflows/ci.yml`) runs lint, format check, typecheck, unit tests, end-to-end
tests (with a MongoDB service container) and the build on every pull request and push to
`main`.

## Troubleshooting

**`pnpm: command not found` or the wrong pnpm version.** Run `corepack enable pnpm` with Node 24
active. Corepack reads the version from `packageManager`.

**`Invalid environment configuration: MONGODB_URI ...` on API start.** `apps/api/.env` is missing
or incomplete: `cp apps/api/.env.example apps/api/.env`.

**API start hangs, then fails with `MongooseServerSelectionError` / authentication failed.**
MongoDB is not running (`pnpm db:up`), or the credentials in `MONGODB_URI` do not match the ones
the volume was created with. See the note under the root `.env` table.

**`/api/v1/health/ready` returns 503.** The API is running but cannot reach MongoDB. Check
`docker compose ps` and `pnpm db:logs`.

**The landing page shows "API: Unreachable".** The API is not running, `VITE_API_BASE_URL` is
wrong (restart `pnpm dev:web` after changing it), or the browser origin is not in
`CORS_ORIGINS` (the browser console shows a CORS error). `localhost` and `127.0.0.1` are
different origins.

**`Port 5173 is already in use` / `EADDRINUSE :3000`.** Another process owns the port. Stop it
or change `DEV_PORT` / `PORT` (and update `CORS_ORIGINS` / `VITE_API_BASE_URL`).

**Port 27017 is already in use.** Another MongoDB is running locally. Set `MONGO_PORT` in the
root `.env` (e.g. `27018`) and update `MONGODB_URI` to match.

**Type errors about `@ptm/shared` not found.** Its build output is missing: run
`pnpm build:shared` (it runs automatically on `pnpm install` and `pnpm dev`).
