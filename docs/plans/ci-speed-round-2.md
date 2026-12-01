# Plan: CI speed round 2

> Label: project:ci-speed-round-2
> Feature branch: feature/ci-speed-round-2
> Follows: #231, #235. Measurement follow-up: #236

A typical PR's critical path should be 5 minutes or less, cold. Today it is 6 to 14 minutes, set by the `e2e` job, which builds the production Docker image (4.5 to 8 min, plus a 268s gha cache export) to run a 5s login-page render check. `front-test` comes next at 4 to 7 minutes per shard because any front change runs all 1,297 test files.

PRs check what changed. Full runs happen only on pushes to main.

## Baseline

From runs 46733032667, 46732439953, 46715955339 and 46709666096.

| Job | Wall time | Main cost |
|---|---|---|
| `e2e` | 6 to 14 min | Image build 267 to 489s, gha cache export 268s, Playwright install 19 to 237s, test 4 to 7s |
| `front-test` x4 | 3 to 10 min | Vitest 212 to 343s per shard, about 50s setup |
| Other jobs | about 1 to 1.5 min each | Full-history checkout and bun install, 30 to 50s per job |
| Actions cache | 4.5 GB | 2.7 GB buildkit layers, 680 MB Go, 505 MB node_modules, a moon entry per commit |

## Decisions

### E2E on PRs runs the app, not the image

- The `e2e` job builds the Go binaries (cached Go build) and the front (`moon run twenty-front:build`) concurrently in one job, then starts `./api` with `FRONT_DIR` pointing at `packages/twenty-front/build`, against a Postgres service container. No Docker build.
- Playwright browsers are cached and keyed on the Playwright version.
- It triggers on front, Go or e2e source changes. Test-only and story-only diffs (`*.test.ts(x)`, `*.spec.ts(x)`, `*.stories.tsx`, `*_test.go`) don't trigger it.

### Real specs run against a CI seed

- A CI-only SQL seed runs after `migrate up`. It inserts a signing key (from `internal/auth/testdata`) and the user `tim@apple.dev` with a membership in the baseline "Twenty" workspace. It is a test fixture, not a product bootstrap.
- The suite is `go-image.smoke.ts`, `login.setup.ts`, `create-record.spec.ts` and `workflow-creation.spec.ts`. `login.setup.ts` changes to match the seeded workspace.
- `create-kanban-view.spec.ts` is skipped while the frontdoor refuses `createOneField` (the data model is frozen). The three commented-out workflow specs stay out.

### PRs run only the relevant e2e specs

- Each spec carries a Playwright tag: `@auth`, `@records` or `@workflows`. Smoke and login always run.
- A checked-in map links source paths (front modules and Go packages) to tags. The `changes` job turns the PR diff into a `--grep` for the matching tags.
- A change the map doesn't cover runs only smoke and login. Main runs every spec.

### The image is built on main only

- A separate `image` job runs on pushes to main and on PRs that touch `packages/twenty-docker/**`. It runs the smoke spec against the built image. It is off the PR critical path.
- The Dockerfile drops `lingui-extract` and keeps `lingui-compile`, because the `.po` catalogs are committed.
- No Docker layer cache.
- `front-static` runs `lingui-extract` and fails if `src/locales` differs, the same way Go's `generated-check` works.

### Front tests are affected-only on PRs

- PRs run `vitest run --project unit --changed $BASE` on one job.
- Main runs the full suite on 4 shards, through a dynamic matrix from `changes`.
- A PR runs the full suite only if it touches root config the import graph can't see: `bun.lock`, `package.json`, `vite.config.ts`, `vitest.config.ts`, `setupTests.ts` or `.github/**`. twenty-shared and twenty-ui changes stay affected-only.
- `logConsoleActiveSourceIdState.test.ts` gets fixed, workers are capped to the runner's cores, and there are no retries.

### Go on front-only PRs runs only the tests that read the front

When the front is affected but Go is not, the `go` job runs only `go test ./internal/frontdoor/... ./internal/metadata/metadatagql/...`. When Go is affected, the full job runs (generated-check, build, vet and test).

### Fewer runners

- Only `changes` fetches full history. Every other job uses a shallow checkout.
- `front-static`, `ui`, `knip` and `shared-emails-utils` merge into one `static` job, with each step gated on its own affected output.

### Cache stays small

- Only pushes to main save caches. PRs restore main's and never write. This covers node_modules, proto, moon, Go and Playwright.
- No Docker layer cache.
- GitHub cache keys can't be overwritten, so a weekly workflow deletes every cache entry except the newest per prefix on `refs/heads/main`.
- The target is under 1.5 GB.

## Expected impact

These are estimates. #236 measures them.

| Run | Now | After |
|---|---|---|
| Front-only or Go-only PR | 6 to 14 min | about 3 to 4 min, set by e2e |
| Test-only or story-only PR | 6 to 14 min | about 1.5 min |
| Root-config PR | 6 to 14 min | about 5 to 6 min |
| Push to main | 8 to 14 min | about 5 to 6 min |
| Jobs per run | about 10 | about 5 |
| Actions cache | 4.5 GB | under 1.5 GB |

## Risks

- The CI seed depends on the auth schema (`signingKey`, user, membership), so a schema change there breaks e2e until the seed is updated.
- `vitest --changed` follows static imports only. Tests that load fixtures through globals or dynamic imports can be missed on PRs, and main's full run is the backstop.
- The tag map can drift. A new area nobody maps gets only smoke and login on PRs.
- The image job builds from scratch, about 4 to 5 min, on main only.

## Tickets

1. Run PR e2e against the Go binary and vite build instead of the Docker image
2. Seed a CI user and signing key so the login, record and workflow specs run (blocked by 1)
3. Run only the e2e specs relevant to a PR's changes (blocked by 2)
4. Build the Docker image on main only and drop lingui-extract from it
5. Run only affected front tests on PRs, with full sharded runs on main
6. Fix the logConsoleActiveSourceIdState flake and cap front-test workers
7. Narrow the Go job to front-reading tests on front-only PRs
8. Shallow-checkout every job but `changes` and merge the small static jobs
9. Save CI caches from main only and prune them weekly
