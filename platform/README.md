# platform

The native side of Sokrat Study, in one pnpm workspace:

- `apps/app`: the Sokrat Study phone app (Expo, React Native).
- `services/api`: the Merlin API, a Cloudflare Worker with a Neon (Postgres) database. It reads a student's deadlines and courses from Merlin and serves the course catalogue. It can also run on Supabase through a `HYPERDRIVE` binding (not switched on); `pnpm supabase-sql` prints the setup SQL, and `TEST_DATABASE_URL` runs the API tests on a real, throwaway Postgres.
  The same API also builds as the Supabase Edge Function `sokrat-api` (`pnpm --filter @sokrat/api build:supabase` writes the committed `supabase/functions/sokrat-api/api.js`; `pnpm test` fails when it is out of date; `pnpm e2e:supabase` runs it in Deno against a throwaway Postgres). It is for staging until Leon approves production; `scripts/supabase-cron.sql` holds its schedule.
- `services/pdf-reader`: the PDF reader used by the API.
- `packages/*`: shared code (`core`, `study`, `connectors`, `practice`). `practice` is the primary-school practice engine; `pnpm --filter @sokrat/practice build` bundles it into the site's `js/vendor/practice-engine.js` (a generated, committed file; drift is gated by `npm run check:practice` at the repo root).

This folder is separate from the website in the repo root: it uses pnpm (not npm), it is listed in `.vercelignore` so it never deploys with the site, and the site's checks and tests do not look at it.

## Install and test

Needs Node 22 or newer and pnpm 11.

```bash
cd platform && pnpm install && pnpm -r test && pnpm -r typecheck
```

Two things differ from a full checkout of Simon's working repo: the app tests that compare against the design tokens (`designs/tokens`) and the Markdown privacy policies (`docs/legal`) are skipped here because those folders are not part of this repo, and the API's catalogue build reads the course content from the repo's own `data/` folder.

## Deploys

Deploys (Cloudflare Workers, app store builds) are run by Simon. Nothing in this repo deploys `platform/`.

## Secrets

Secrets live in Cloudflare (Worker secrets and bindings) and are never committed. There is no `.env` in this folder, and the `.gitignore` here keeps it that way. Do not add keys, tokens or connection strings to any file.

## Licence

`platform/` is part of this repository and under the same licence, GNU AGPL v3.0 (see `LICENSE` in the repo root).
