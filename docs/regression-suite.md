# Regression Suite

15 important regression test cases to cover core functionality of Gitea. Four of them are negative test cases. The full step-by-step versions live in `docs/manual-test-cases/`.

| ID | Test Case | Area | Type | Justification |
|---|---|---|---|---|
| REG-01 | User can register a new account | Auth (Medium) | Positive | Auth (Medium, core entry point). Broken registration blocks all users. |
| REG-02 | User can log in with valid credentials | Auth (Medium) | Positive | Auth (Medium, login dependency for every protected flow). If login fails, no other user flow can proceed. |
| REG-03 | User cannot log in with an invalid password | Auth (Medium) | Negative | Auth (Medium, negative security check). Invalid credentials must be rejected or accounts are exposed. |
| REG-04 | User can log out | Auth (Medium) | Positive | Auth (Medium, session end). A broken logout leaves a session active for the next user. |
| REG-05 | Create a new repository | Repo (High) | Positive | Repo (High, main Git forge flow and main-flow smoke test). Broken creation blocks all projects. |
| REG-06 | View repository page and clone URL | Repo (High) | Positive | Repo (High, clone URL is why Gitea exists). A wrong or missing URL stops users from checking out code. |
| REG-07 | Cannot create a repository with a duplicate name | Repo (High) | Negative | Repo (High, duplicate-name boundary). Silently overwriting a duplicate name would destroy an existing repo. |
| REG-08 | Create a new issue | Issues (High) | Positive | Issues (High, three API defects found: BUG-01 to BUG-03). Broken issue creation stops collaboration. |
| REG-09 | View an issue and add a comment | Issues (High) | Positive | Issues (High, comment path linked to BUG-02). If comments fail, discussion on issues is lost. |
| REG-10 | Cannot create an issue with an empty title | Issues (High) | Negative | Issues (High, negative validation linked to BUG-01). Accepting an empty title creates unusable issues. |
| REG-11 | Create a pull request | PRs (Medium) | Positive | PRs (Medium, multi-step branch/compare flow). A broken PR form blocks code review. |
| REG-12 | View pull request details | PRs (Medium) | Positive | PRs (Medium, review details). If the diff cannot be viewed, reviewers cannot approve changes. |
| REG-13 | View and edit user profile | Profile (Low) | Positive | Profile (Low, no defects found, minor harm). Kept as a fast check because it is already automated. |
| REG-14 | API rejects an invalid token | API auth (Medium) | Negative | API auth (Medium, negative security check). Returning data for an invalid token would leak private repos. |
| REG-15 | List user's repositories via API | API CRUD (Medium) | Positive | API CRUD (Medium, integration entry point). A broken list endpoint stops clients from discovering repos. |

## Not in the suite, and why
- BUG-01 to BUG-05: kept in `api/tests/03-write.spec.ts` as `test.fail()` cases with cleanup in `finally`, not repeated manually.
- API boundary/CRUD variants (empty title, 255/256-char title, invalid token, 404, CRUD flow): already automated in `api/tests/`.
- Out-of-scope areas: LFS, webhooks, email, OAuth/SSO, admin settings, PR merge conflicts — reasons in `docs/test-strategy.md`.
