# CLAUDE.md

Instructions for Claude Code sessions in this repository.

## Product context

SaaS for independent personal trainers: onboard students, build training programs, track
workouts and progress, communicate. The trainer is the paying customer; students use a
mobile-first training experience. Trainers stay in control: AI (future) only suggests, the
trainer approves. Details: `docs/product/vision.md`.

The project is at the foundation stage. Build features incrementally and only when asked.

## Stack

- pnpm 12 workspaces, Node 24 LTS (`.nvmrc`), TypeScript 6 strict (not 7: tooling does not
  support it yet).
- `apps/web`: React 19, Vite 8, React Router 8, Tailwind 4, shadcn/ui, TanStack Query 5.
- `apps/api`: NestJS 12 (**ESM**), REST under `/api/v1`, Swagger, Mongoose 9, class-validator.
- `packages/shared` (`@ptm/shared`): framework-independent types/constants, built to `dist`.
- MongoDB 8 via Docker Compose. Vitest everywhere (API unit + e2e, web with Testing Library).

Architecture and rationale: `docs/architecture/overview.md`. UI foundation:
`docs/design/ui-foundation.md`.

## Commands (from the repo root)

```bash
pnpm db:up            # MongoDB (needed by the API and e2e tests)
pnpm dev              # shared watch + API + web
pnpm lint && pnpm format:check && pnpm typecheck && pnpm test && pnpm test:e2e && pnpm build
pnpm format           # fix formatting
pnpm --filter @ptm/api <script>   # one package
```

Before declaring work done, run lint, format:check, typecheck, test (and test:e2e when the API
changed) and report the real results.

## Conventions

### API

- One Nest module per business domain in `src/modules/<domain>/` (controller, service, DTOs,
  schemas). No shared technical-layer folders across domains.
- Controllers: HTTP only (DTOs, status codes, Swagger decorators). Business logic lives in
  services and must not depend on Express/HTTP types.
- ESM: relative imports end in `.js` (`import { X } from './x.js'`). CommonJS packages such as
  `mongoose` only expose their default export at runtime: use `import mongoose from 'mongoose'`
  for values; named imports are fine for types. Vitest does not catch this — `pnpm build` plus
  running `node dist/main.js` does.
- Injected classes must be value imports (decorator metadata); ESLint's type-import rule is off
  in the API for this reason.
- Every request body/query uses a DTO class with class-validator decorators. The global
  `ValidationPipe` whitelists and rejects unknown properties.
- Throw Nest `HttpException` subclasses; keep the default error format.
- New env variables: add to `EnvironmentVariables` (validated), `apps/api/.env.example`, the
  README table and CI if needed.
- Document endpoints with `@nestjs/swagger` decorators.
- HTTP-wide setup goes in `src/app.setup.ts` so e2e tests get it too.

### Web

- Feature code in `src/features/<feature>/` (api functions, hooks, components); route-level
  composition in `src/pages/`; routes in `src/routes/routes.tsx`.
- All HTTP goes through `src/lib/api-client.ts`; all server state through TanStack Query.
- UI rules live in `docs/design/ui-foundation.md`; `/dev/ui` (dev only) shows every token and
  component. Dark theme first, mostly monochrome, one color accent (`brand`) used sparingly.
- Style only with semantic tokens (`bg-card`, `text-muted-foreground`, `border-border`, ...);
  never raw colors. New tokens go in both themes in `src/index.css` and in the showcase.
- Primitives: `src/components/ui` (shadcn/ui, restyled). Patterns: `src/components` (`Page`,
  `PageHeader`, `Section`, `StatCard`, `List`/`ListRow`, `EmptyState`). Compose pages from them.
- After `pnpm dlx shadcn@latest add`, fix the generated file: import `cn` from `@/lib/utils`
  (the CLI may import and install an npm package named `cn`; remove it), use tokens and the
  `focus-ring` utility.
- Coach Portal pages: routes under `/coach` (`CoachLayout`, desktop-first). Student App pages:
  routes under `/student` (`StudentLayout`, mobile-first). Use the `@/` alias for imports.

### Shared

- `@ptm/shared` holds only contracts and pure utilities used by both apps. Never Mongoose
  schemas, Nest/React code or backend internals. Rebuilt by `pnpm dev`; run
  `pnpm build:shared` after editing it outside `pnpm dev`.

## Testing

- API unit tests: `*.spec.ts` next to the code, `@nestjs/testing`, mock infrastructure.
- API e2e tests: `apps/api/test/*.e2e-spec.ts`, real MongoDB, use `setupApp()`.
- Web: `*.test.tsx` next to the code; render real routes via `renderRoute()` in
  `src/test/render.tsx`; mock `fetch`, not internal modules.
- Every feature ships with tests for its behavior. No coverage targets.

## Coding standards

- Strict TypeScript; no `any` (type-aware ESLint enforces unsafe-any rules). No floating
  promises.
- Prettier formatting (single quotes, trailing commas, width 100). Don't hand-format.
- Explicit, simple code over abstractions. No generic frameworks on top of Nest or React.
- Comments explain why, not what.

## Security and privacy

- The product will be multi-tenant and store sensitive student health data. Every
  tenant-owned query must be scoped by the authenticated trainer/tenant, derived server-side,
  never from client input.
- Never log or return sensitive fields unnecessarily. Never put secrets in `VITE_*` variables.
- Never commit secrets; `.env` files are git-ignored, only `.env.example` with dev defaults is
  committed.
- Keep servers and MongoDB bound to `127.0.0.1` by default; CORS is an explicit allow-list.
- Validate all input with DTOs.

## Dependencies

- Add a dependency only with a clear, current need, and say why in the PR. Prefer what the
  stack already provides.
- Pick stable versions compatible with the rest of the stack (check peer dependencies).
- Install in the package that uses it (`pnpm --filter <pkg> add`), not the root, unless it is
  workspace tooling.
- Dependency install scripts are blocked by default; allow one in `pnpm-workspace.yaml`
  (`allowBuilds`) only when it is required.
- Do not introduce Nx/Turborepo, Redis, queues, microservices, or AI SDKs without an explicit
  decision.

## Git

- Work on a branch and open a PR into `main`; CI must pass.
