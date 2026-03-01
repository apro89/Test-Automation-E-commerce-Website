# Assumptions and Limitations

This document satisfies the assignment requirement to **document any assumptions or limitations** of the test automation framework and tests. It clarifies what the framework assumes, what is in scope, and what is not covered or may need maintenance.

---

## Assumptions

### Application and users

- **Application under test:** [Saucedemo](https://www.saucedemo.com/) (Swag Labs). Public demo site; no custom backend or test users are created.
- **Users:** Only the built-in Saucedemo users are used:
  - `standard_user`, `problem_user`, `performance_glitch_user`, `error_user`, `visual_user` — can log in.
  - `locked_out_user` — must see “locked out” error.
  - Password for all: `secret_sauce`.
- **Language:** All selectors and assertions are in English (site is English).

### Test data

- **Checkout:** A single fixed dataset in `src/data/checkout.ts` (e.g. Jane Doe, 12345) is used for all checkout tests. No dynamic or random data; no real PII.

### Environment and execution

- **Browsers:** Chromium and WebKit only (as per assignment). Firefox is not in the default config.
- **Node:** Node.js >= 18 (see `.nvmrc`). Playwright and the project are not validated on Node 16 or below.
- **Stability:** Tests assume the Saucedemo UI and behaviour match the current implementation (e.g. same `data-test` attributes, same error messages and flows). If the site changes, some selectors or expectations may need updates.
- **Network:** Tests assume the site is reachable (no offline or mocked server). `BASE_URL` can be overridden via env for staging/proxy if needed.

### CI/CD

- **CI:** When `CI=true`, the framework uses CI-oriented settings (e.g. retries, worker count). Browsers are expected to be installed in CI via `npx playwright install --with-deps chromium webkit` (or equivalent). No `.env` file is required in CI; variables (e.g. `BASE_URL`) can be set in the pipeline.

## Limitations

### Functional coverage

- **problem_user / error_user / visual_user:** These users are only checked for “can log in and see Products”. Known Saucedemo quirks (e.g. broken images, checkout errors for some users) are not asserted; the focus is on a stable core flow with `standard_user`.
- **Performance (performance_glitch_user):** Login is verified only; no explicit performance or timing assertions.
- **Burger menu – Reset App State:** The “Reset App State” menu item is only verified as visible and correctly labelled in the open/close menu test. The *action* of resetting app state (e.g. clearing the cart) is not tested.
- **Checkout validation:** Only the happy path and cancel/back navigation are covered. Empty or invalid checkout fields are not tested (could be added later).
- **Accessibility and visual:** No a11y or visual regression tests; only functional behaviour is validated.

### Technical

- **No API or backend mocking:** All tests are UI-only against the live (or env-configured) Saucedemo URL.
- **No custom test database or users:** Cannot create or delete users; only predefined accounts are used.
- **Reporting:** Built-in List and HTML reporters only. No Allure or other third-party reporting in the current setup (can be added for CI).
- **Parallelism:** Tests run in parallel by default; in CI, worker count is reduced. No strict isolation between tests beyond a fresh browser context per test; `testWithAuth` logs in at the start of each test.

### Maintenance

- **Selectors:** Reliance on Saucedemo’s `data-test` attributes and DOM structure. If the site is updated, locators in pages and components may need to be updated.
- **Text and errors:** All expected messages are in `src/constants/texts.ts`. If Saucedemo changes copy, constants and possibly assertions must be updated.

These assumptions and limitations are intended to clarify scope for reviewers and for future CI/CD and maintenance work.
