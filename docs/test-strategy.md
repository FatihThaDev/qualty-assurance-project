# Test Strategy

## Functional Scope

**In Scope:**
- User authentication (login/logout, registration)
- Repository management (create, view, clone)
- Issues (create, view, comment)
- Pull Requests (create, view)
- Basic user profile settings
- Accessing repos via web UI and API

**Out of Scope:**
- Advanced admin settings
- LFS, Webhooks, and integrations
- Email functionality
- External auth (OAuth/SSO)

## Test Levels and Tools

| Test Level | Tool | Purpose |
|---|---|---|
| Manual | Markdown test cases | Core functionality checks |
| API | Playwright | Test Gitea REST API endpoints |
| E2E/UI | Playwright | Test user flows through browser |
| Unit | Vitest | Isolated component tests for BioStock |

**When:** after every push run `@smoke` E2E and the API suite; before a release run full E2E, API, and all 15 manual cases.

## Test Design Techniques

API tests use:
- **Equivalence partitioning:** valid requests, invalid resources (404), missing/invalid auth, invalid field formats/patterns.
- **Boundary value analysis:** 255-char issue title (valid boundary) and 256-char issue title (over-max boundary).
- **Error guessing:** whitespace-only fields, empty strings, invalid colors, duplicate resources.
- **State/flow testing:** create -> read -> update -> delete -> verify deleted.

Defect tests are marked with `test.fail()` and a bug id. Gitea defects currently covered: BUG-01 (whitespace-only issue title), BUG-02 (whitespace-only comment body), BUG-03 (256-char issue title accepted/truncated), BUG-04 (whitespace-only label name), and BUG-05 (whitespace-only milestone title).

## Test Data and Environment

- **Environment:** Locally installed Gitea `28.3.0` at [http://localhost:3000](http://localhost:3000), Chromium and Firefox
- **Database:** SQLite (default for local testing)
- **Test Data:** Create dedicated test users and test repos. Use API tokens for API tests.
- **Setup:** Follow instructions in README to spin up Gitea via Docker or binary.

## Entry/Exit Criteria

**Entry Criteria:**
- Gitea instance is up and accessible at `http://localhost:3000` (`28.3.0`)
- Test users/repos can be created
- Test environment matches setup in README

**Exit Criteria:**
1. Coverage: all 15 regression cases and all `@smoke` E2E tests (5 × 2 browsers = 10 runs) passed.
2. API: all 12 API tests pass, including the 5 expected `test.fail()` defect tests (0 unexpected failures).
3. Defect rate: fewer than 2 unexpected failures per 100 test runs in two consecutive full runs.
4. Open defects: 0 open High-severity defects. All known defects BUG-01 to BUG-05 documented in `/bugs/` and tracked with `test.fail()`.
5. Agreement: the test author and the reviewer have read this list and agree.

**Risk that is left:** out-of-scope areas are listed in Scope; highest remaining risk is F3 Issues (20), F2 Repositories (15), F4 Labels and milestones (15). **Advice:** accept once BUG-01 to BUG-05 are written up in `/bugs/`, since no High-severity defect is open.

## Risks

**Product risks** (score = likelihood × impact; High ≥ 15, Medium 8–14, Low ≤ 7):

| ID | Feature | L | I | Score | Band | Reason |
|---|---|---:|---:|---:|---|---|
| F1 | Authentication (register, login, logout) | 2 | 5 | 10 | Medium | Core entry point with security impact; no defects found in manual cases, but broken login blocks every user. |
| F2 | Repositories (create, view, clone URL, duplicate name) | 3 | 5 | 15 | High | Main Git forge flow with a CSS fallback locator; a broken repo blocks all collaboration and cloning. |
| F3 | Issues (create, view, comment, validation) | 5 | 4 | 20 | High | Three API defects found (BUG-01 whitespace title, BUG-02 whitespace comment, BUG-03 256-char truncation); bad issue data corrupts collaboration. |
| F4 | Labels and milestones | 5 | 3 | 15 | High | Two API defects found (BUG-04 whitespace label, BUG-05 whitespace milestone); blank names break filtering and planning. |
| F5 | Pull requests (create, view) | 3 | 4 | 12 | Medium | Multi-step branch/compare flow with no defects found, but a broken PR blocks code review. |
| F6 | API authentication and access control | 2 | 5 | 10 | Medium | Invalid-token 401 and 404 checks passed, but a token leak would expose private repositories. |
| F7 | User profile settings | 2 | 2 | 4 | Low | Simple form with no defects found, and a wrong display name causes only minor inconvenience. |
| F8 | API repository CRUD and version | 2 | 4 | 8 | Medium | CRUD and 255-char boundary passed, but a broken repo API would break integrations. |

**Project risks:**

| Risk | Mitigation |
|---|---|
| Dirty state between tests | Reset DB between test runs |
| Instance not ready before tests | Check `/api/v1/version` before running tests |
| Unreliable UI tests | Keep tests simple and use fresh test data |
| Port conflicts | Use default port or configure one that isn't used |
