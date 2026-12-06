# AGENTS.md

Spar is a Vietnamese spa management product split into three independent apps. The root `readme.md` is the current setup reference; `api/README.md` and `web/README.md` still contain stale starter text.

## Layout and commands

There is no root `package.json`, workspace, CI, or pre-commit config. Install and run each app from its own directory. The root `Dockerfile` is empty.

| App | Stack | Commands |
| --- | --- | --- |
| `api` | Express 5, TypeORM/PostgreSQL, Zod | `pnpm install`; `pnpm dev` (nodemon + tsx, entry `src/index.ts`, port 8080); `npx tsc --noEmit` |
| `web` | React 19, Vite, Ant Design, TanStack Query, Redux | `pnpm install`; `pnpm dev` (port 3000); `pnpm lint`; `pnpm tsc`; `pnpm build` |
| `mobile` | React Native 0.85 (Node >= 22.11) | `npm install`; `npm start`; `npm run android` / `npm run ios`; `npm run lint`; `npm test -- App.test.tsx` |

- `web` has no tests. `pnpm build` runs `tsc -b && vite build` and writes to repo-root `dist/`.
- `api` has no build or lint script; its `test` script is a failing placeholder. Mobile only has the template Jest test.
- `api` and `web` each track both `pnpm-lock.yaml` and `package-lock.json`. The root README uses pnpm for these, mobile uses npm. Do not regenerate both lockfile variants.

## API state

- The API cannot start or typecheck as committed. `src/routes/merchant/index.ts` imports missing routers for ingredients, dishes, units, tables, materials, and providers; `src/container.ts` and `src/entities/store.entity.ts` also import missing repositories, services, and entities. Create those files before expecting any API route to run.
- `src/index.ts` is the real entrypoint. Root `server.ts` is stale (port 3000, `/api`); `pnpm start` runs it, and `start:staging` / `start:prod` point at `dist/index.js`, which is never built.
- `src/modules/dish-category` is the only new-style module wired end to end (create and list only; some usecase methods are stubs). New modules follow `model` (TypeORM `.model.ts` + Zod `.dto.ts`), `interface`, `infras/repo`, `usecase`, `infras/transport/http-service`, then a module factory mounted in `routes/merchant/index.ts`. Older code uses controller/service/repository with singletons in `src/container.ts`.
- API imports use NodeNext-style `.js` suffixes even though the sources are `.ts`, plus the `~/*` alias. Keep both conventions.
- TypeORM has no migrations. Schema sync is controlled by `DB_SYNCHRONIZE`; entity globs are hardcoded to `src/entities/**/*.ts` and `src/modules/**/*.model.ts`, so they only load from source, not `dist`.

## Configuration gotchas

- `pnpm dev` sets `NODE_ENV=development`, which loads `api/.env.development`. `config/env.ts` validates only `PORT` (default 8080) and `DB_*` at boot; Cloudinary, Resend, and Google OAuth values are read directly.
- `config/db.config.ts` also imports `dotenv/config`, so `api/.env` can be loaded too. dotenv does not override existing values, so do not keep conflicting values in `.env` and `.env.development`.
- Web `.env.example` is incomplete: `VITE_API_URL` must include `/api/v1/merchant` (for example `http://localhost:8080/api/v1/merchant`) because `src/api/*` uses relative paths. The existing `VITE_EVIRONMENT` misspelling is intentional and read by `src/setting.ts`; keep it.
- API auth headers are `access-token`, `x-user-id`, and `x-store-id`, not `Authorization`. Tenant-scoped routes (`dish-categories` and everything after it) require `x-store-id`.

## Web conventions

- Alias `@` points to `src`. `tsconfig.app.json` enables `verbatimModuleSyntax`, `noUnusedLocals`, and `noUnusedParameters`, so use `import type` and remove unused symbols.
- A CRUD feature is usually `src/api/<resource>.api.ts`, `src/hooks/data/use<Resource>.ts`, `src/pages/<feature>/` page + modal, and shared types in `src/types/`. The shared axios instance injects auth headers and shows success/error alerts automatically.
- UI copy and API messages are Vietnamese. Web translations live in `public/locales/{vi,en}/` (default `vi`).
