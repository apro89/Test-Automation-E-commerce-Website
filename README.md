# Test Automation for E-commerce Website

E2E test automation for [Saucedemo](https://www.saucedemo.com/) using **Playwright** and **TypeScript**. Covers authentication, products, cart, checkout, and burger menu.

## Prerequisites

- Node.js >= 18 (see `.nvmrc`)
- npm

## Setup

```bash
nvm use
npm install
npx playwright install
```

This installs Chromium and WebKit. If you only need Chromium:

```bash
npx playwright install chromium
```

**If tests fail with "Executable doesn't exist":** run `npx playwright install` (or `npx playwright install chromium webkit`) so browsers are in your Playwright cache.

## Environment (CI/CD-friendly)

Copy `.env.example` to `.env` and adjust if needed. All config can be overridden via env:

| Variable   | Description                    | Default                    |
|-----------|---------------------------------|----------------------------|
| `BASE_URL`| Application under test         | `https://www.saucedemo.com`|
| `CI`      | Set to `true` in CI            | -                          |
| `HEADED`  | Run with visible browser       | -                          |
| `SLOW_MO` | Slow down by N ms (debug)      | 0                          |

In CI, set `BASE_URL` and `CI=true` in the pipeline; no `.env` file is required.

## Project Structure

```
src/
├── config/         # Env and app config
├── constants/      # UI texts and URL patterns
├── data/           # Test data (users, checkout form)
├── factories/      # Page factory (create page by type)
├── pages/          # Page Object Model
├── components/     # Reusable UI (e.g. BurgerMenu)
├── fixtures/       # Playwright fixtures (pages + testWithAuth)
└── tests/          # Specs by feature
    ├── auth/
    ├── products/
    ├── cart/
    ├── checkout/
    └── burger-menu/
```

## Run Tests

```bash
npm test                  # headless, Chromium + WebKit
npm run test:headed       # with browser UI
npm run test:ui           # Playwright UI mode
npm run test:debug        # step-by-step debug
npm run report            # open last HTML report
```

Run a single project (browser):

```bash
npx playwright test --project=chromium
npx playwright test --project=webkit
```

## Test Reports

- **List** reporter: console output
- **HTML** reporter: `playwright-report/` (open with `npm run report`)

Trace, screenshot, and video are kept on failure (`test-results/`).

## Documentation

- **[Assignment deliverable](docs/ASSIGNMENT_DELIVERABLE.md)** — Test execution demonstration, framework structure, test architecture, and design patterns (for reviewers).
- [Test execution (how to run and demonstrate)](docs/TEST_EXECUTION.md)
- [Framework structure and design patterns](docs/FRAMEWORK.md)
- [Test scenarios in Cucumber/Gherkin format](docs/SCENARIOS_CUCUMBER.md)
- [Assumptions and limitations](docs/ASSUMPTIONS_AND_LIMITATIONS.md)
- [CI/CD pipeline](docs/CI_CD.md)

## CI/CD

A **GitHub Actions** pipeline runs all tests on every push and pull request to `main`/`master`.

- **Workflow:** [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml)
- **Steps:** Checkout → Node (from `.nvmrc`) → `npm ci` → Install Chromium & WebKit → Run `npx playwright test` with `CI=true` and `BASE_URL`
- **Artifacts:** Playwright HTML report (every run); test-results (on failure) — download from the Actions tab

See [docs/CI_CD.md](docs/CI_CD.md) for a full description. Override `BASE_URL` via workflow env or repository variables; see `.env.example` for variable list.
