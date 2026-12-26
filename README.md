# Quality Assurance Project - Gitea (SUT)

## Overview

[Gitea](https://about.gitea.com/) is a lightweight, self-hostable Git forge that will serve as my **System Under Test (SUT)**. It provides repository hosting, issue tracking, pull requests, user management, and everything else you would expect from services like GitHub, but running locally.

**Local URL:** [http://localhost:3000](http://localhost:3000)  
**Default Port:** `3000` (configurable)  
**Type:** Self-hosted Git service (Docker / prebuilt binary)

## Prerequisites

Before getting started, make sure you have the following installed:

| Tool | Minimum Version | Notes |
|---|---|---|
| [Git](https://git-scm.com/) | 2.x+ | For cloning and version control |
| [Docker](https://www.docker.com/) | Latest stable | Used to run Gitea |
| [Node.js](https://nodejs.org/) | 22+ | Only needed for the automated API/E2E tests (includes `npm`) |
| `curl` | Any | For the health check |

## Setup & Installation

The SUT runs in Docker with a single command. No Gitea source code, Go toolchain, or external database is needed.

### Option A: Docker (Recommended)

**1. Start Gitea:**

```bash
docker run -d --name gitea-sut -p 3000:3000 -v gitea-data:/data gitea/gitea:28.3.0
```

What each part does:

| Flag | Meaning |
|---|---|
| `-d` | Run the container in the background |
| `--name gitea-sut` | Name the container `gitea-sut` (used by the stop/reset commands below) |
| `-p 3000:3000` | Expose Gitea on `http://localhost:3000` |
| `-v gitea-data:/data` | Keep Gitea's data (database, repos) in a named volume so it survives restarts |

**2. Complete the initial setup (first run only):**

Open [http://localhost:3000](http://localhost:3000) in a browser. The first-run installer is shown:

- **Database Type:** SQLite3 (default) - no external database needed
- **Base URL / Server Settings:** leave the defaults
- **Administrator Account:** create one, e.g. username `gitea-admin` (do **not** use `testuser` - the test cases register that user themselves)
- Click **Install**

**3. Verify the instance is up:**

```bash
curl -s http://localhost:3000/api/v1/version
```

You should get a JSON response with the Gitea version.

**4. Create the test user and test data:**

The automated tests expect a normal test user (separate from the admin account you created in the installer).

1. Open [http://localhost:3000/user/sign_up](http://localhost:3000/user/sign_up) and register:
   - **Username:** `testuser`
   - **Password:** `Secret123` (or your own. If you change it, also update `e2e/.env` / `api/.env`)
   - Use any email address
2. For the **API and E2E tests**, while logged in as `testuser`:
   - Create a repository named `test-repo` (click **+ => New Repository**, check **Initialize Repository**). Both API and UI tests use this repo.
   - Create one issue in `test-repo` (Issues => New Issue) so issue `#1` exists (required by the API tests)
   - Generate an API token in **Settings => Applications => Generate Token** and copy it (required by the API tests; Gitea shows it only once)
3. The manual test cases in `docs/manual-test-cases/` also create this data as you follow them (TC-01 creates `testuser`, TC-05 creates `test-repo`, TC-08 creates an issue).

### Start / stop the container

```bash
docker stop gitea-sut        # stop
docker start gitea-sut       # start again (data is kept)
```

### Reset for a clean slate

Between test runs you can wipe everything and start fresh:

```bash
docker stop gitea-sut && docker rm gitea-sut && docker volume rm gitea-data
```

Then repeat the setup above (installer + test user/data).

### Option B: Prebuilt Binary

If you don't want to use Docker:

1. Download the latest [Gitea binary](https://dl.gitea.com/gitea/) for your OS.
2. Create a working directory (e.g. `~/gitea`).
3. Copy the `gitea` binary there and make it executable: `chmod +x gitea`.
4. Run it: `./gitea web` (on first run it'll guide you through the installer at `http://localhost:3000`).
5. Use SQLite for simplicity.

## Test Documentation

- Test strategy: `docs/test-strategy.md`
- Regression suite: `docs/regression-suite.md`
- Manual test cases: `docs/manual-test-cases/` (results are recorded in each file). All 15 manual cases passed, so no bug IDs are linked in the manual results. Defects were found during API testing and are reported in `/bugs/`.
- Bug reports: `bugs/`

## Quick Health Check

Once your instance is up, verify it's running:

```bash
# Check version
curl -s http://localhost:3000/api/v1/version

# Check health/status
curl -s http://localhost:3000/api/healthz  # if enabled
```


## Unit Tests
---

BioStock uses [Vitest](https://vitest.dev/) for unit tests. The tests live in the `@/app/tests/` folder and are configured in `vitest.config.ts`.

- **Framework:** Vitest
- **Test files:** 2
- **Total tests:** 15
- **External services:** not used
- **Mocks:** none (tests don't use external services); `vi.fn()` is used for callback props

## How to run

- In the root folder of [BioStock](https://github.com/FatihTheDev/biostock) (the folder with `package.json`, not `biostock/app`), install the dependencies:

```bash
npm ci
```

- Run tests:

```bash
npm test
```

- Run with coverage:

```bash
npm run coverage
```

Coverage is printed in the terminal and written to the `coverage/` folder.

## Coverage

Latest report:

------------------------------|---------|----------|---------|---------|-------------------
File                          | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
------------------------------|---------|----------|---------|---------|-------------------
All files                     |     100 |      100 |     100 |     100 |                   
 app/components/floatinginput |     100 |      100 |     100 |     100 |                   
  floatinginput.tsx           |     100 |      100 |     100 |     100 |                   
 lib                          |     100 |      100 |     100 |     100 |                   
  schemas.ts                  |     100 |      100 |     100 |     100 |                   
------------------------------|---------|----------|---------|---------|-------------------

### What coverage tells us

Every statement, branch, and function in the tested files is executed by the tests. The validation rules and the search and input component behaviour are covered.

### What coverage does not tell us

Coverage does not prove that the assertions are meaningful, that code is correct and that all files in the project are tested. It does not cover:

- MongoDB models,
- live TheMealDB responses,
- the visual layout and accessibility.

A high coverage number is not a replacement for code review or integration/end-to-end testing.

Coverage only tells me that every line ran, not that I checked all the edges of the rules. For example, if the ingredient rule in `lib/schemas.ts` were changed from `min(1)` to `min(2)`, a valid one-letter ingredient like `"a"` would be wrongly rejected, yet all my tests with names like "Tomato" and "Salt" would still pass and coverage would still be 100%. That is why I added the test with `"a"`. So I treat the number as a list of missing tests, not as proof of quality.

Project that unit tests are performed on is [`BioStock`](https://github.com/FatihTheDev/biostock)

## API Tests

API under test: `http://localhost:3000/api/v1` (Gitea REST API). Playwright's `request` client runs the tests in `api/tests/` - no browser needed.

Setup:
1. Start Gitea and make sure `testuser` exists with `test-repo` and at least one issue (see "Create the test user and test data" above)
2. `cd api && npm ci`
3. `cp .env.example .env`, then fill in `GITEA_TOKEN` (the token you generated for `testuser`). Keep `GITEA_USER=testuser`, `GITEA_REPO=test-repo`, `GITEA_ISSUE=1` unless you changed them.

Run all tests: `cd api && npm test` (or `npx playwright test`)  
Check independence: `cd api && npx playwright test --repeat-each=3`  
Open the report: `cd api && npx playwright show-report`

Coverage: status codes, response bodies, invalid input, invalid authorization, not found, valid/invalid boundary values, and a create-read-update-delete flow with clean-up. Five tests are marked `test.fail()` with BUG-01 to BUG-05; they document real Gitea defects and are expected to fail. The test cases use equivalence partitioning (valid, invalid, auth, not-found classes), boundary value analysis (255-char valid title and 256-char over-max title), and error guessing (whitespace-only fields, empty strings).

## End-to-End (UI) Tests

UI tests are in `e2e/` (Playwright + TypeScript). They run against a local Gitea instance in two browsers (Chromium and Firefox).

Setup:
1. Start Gitea, then complete "Create the test user and test data" above: register `testuser` and create `test-repo`. The UI tests use this existing repo; they do not create it.
2. `cd e2e && npm ci`
3. `npx playwright install chromium firefox`
4. `cp .env.example .env` and adjust values if needed (must match the test user's credentials and `GITEA_REPO` must match the repo you created)

Run smoke tests: `cd e2e && npx playwright test --grep @smoke`  
Run regression tests: `cd e2e && npx playwright test --grep @regression`  
Run all: `cd e2e && npm test`  
Open report: `cd e2e && npx playwright show-report`

Notes: tests are tagged `@smoke` / `@regression`, use page objects + fixtures, and run in Chromium and Firefox. Most UI tests use the seeded `test-repo`; REG-05 creates and deletes its own throwaway repo. Traces and screenshots are kept on failure. Locators prefer `getByRole`/`getByLabel`; CSS selectors are used only when Gitea does not expose a stable role or label.

## How to Contribute

1. **Fork & branch** - Fork this repo and create a branch: `git checkout -b your-branch-name`
2. **Set up your SUT** - Spin up a local Gitea instance using the setup above
3. **Write your tests** - Keep them simple, deterministic, and follow existing patterns
4. **Test locally** - Run against a fresh instance if you need a clean state
5. **Open a PR** - Push your branch and open a PR with a short description of what you added/fixed
