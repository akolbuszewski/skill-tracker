# skil-trainer monorepo

This repository is a monorepo managed with `pnpm workspaces` and `Turborepo`.

## Structure

- `apps/backend` - NestJS API
- `apps/frontend` - Next.js app
- `packages/types` - shared TypeScript contracts (OpenAPI generated types)

## Install

```bash
pnpm install
```

## Run

```bash
pnpm dev
```

Run a single app:

```bash
pnpm dev:backend
pnpm dev:frontend
```

## Build, lint, test

```bash
pnpm build
pnpm lint
pnpm test
```

Per app:

```bash
pnpm build:backend
pnpm build:frontend
pnpm lint:backend
pnpm lint:frontend
pnpm test:backend
```

## Regenerate backend API types

```bash
pnpm --filter frontend run api:types
# or
make api-types
```

## Backend Docker shortcuts

From the repository root:

```bash
make up
make down
make logs
```
