# Framework Structure and Design Patterns

## Overview

The project uses **Playwright** with **TypeScript** and follows a layered structure: config, data, constants, page objects, components, fixtures, and tests. This keeps tests readable and maintainable and makes CI/CD configuration straightforward.

## Architecture

### 1. Config and environment

- **`src/config/env.ts`**  
  Central place for environment variables (with `dotenv`). Used by app code when needed; Playwright config reads `process.env` after `dotenv/config` is loaded.

- **`playwright.config.ts`**  
  Loads `dotenv/config`, uses `BASE_URL` and `CI` from env, runs tests in **Chromium** and **WebKit**. Trace, screenshot, and video are kept on failure.

### 2. Test data management strategy

The project uses a **centralised, fixed-data** approach: all test input lives under `src/data/` and (for expected UI text) `src/constants/`. Tests never hardcode credentials or form payloads; they import from these modules.

| Aspect | Strategy in this project |
|--------|--------------------------|
| **Source** | TypeScript modules in `src/data/` (`users.ts`, `checkout.ts`). Expected texts and URL patterns in `src/constants/texts.ts` and `urls.ts`. |
| **Credentials** | `src/data/users.ts`: all Saucedemo usernames and shared password (`secret_sauce`). Typed exports (`UserCredentials`, `Username`) and helpers (e.g. `invalidCredentials` for negative tests). |
| **Form data** | `src/data/checkout.ts`: single fixed object (first name, last name, postal code) for all checkout flows. Typed as `CheckoutFormData`. |
| **Repeatability** | Data is fixed, not generated at runtime. Same inputs every run → stable, deterministic tests. |
| **Isolation** | Tests run against the public Saucedemo demo; no custom backend or test DB. No production data; only built-in demo users and fake form data. |
| **Security / PII** | No real personal data in the repo. Checkout uses clearly fake values (e.g. placeholder names and postal code). Suitable for demo and CI. |
| **Maintenance** | Single place to update: change a user or checkout payload in `data/`, or expected text in `constants/`. All specs that import it stay in sync. |

**Summary:** One source of truth for test data and expected strings; fixed datasets for repeatability; no PII; easy to maintain and safe for version control and CI.

### 3. Constants (single source of truth)

- **`src/constants/texts.ts`**  
  All UI-facing strings: page titles, auth errors, button labels, menu items, checkout completion text, sort option labels. Assertions and page logic use these constants so that:
  - Text changes are updated in one place.
  - Typos and duplication are avoided.

### 4. Page Object Model (POM)

- **`src/pages/`**  
  One class per main screen: `LoginPage`, `InventoryPage`, `CartPage`, `CheckoutStepOnePage`, `CheckoutStepTwoPage`, `CheckoutCompletePage`. Each holds:
  - Locators (prefer `data-test` where available).
  - Actions (e.g. `login`, `addItemToCart`, `fillForm`, `submit`).
  - No assertions; expectations stay in tests.

- **`src/components/BurgerMenu.ts`**  
  Reusable component: open/close, All Items, About, Logout, Reset App State. Used from any page that has the menu.

This keeps selectors and flows in one place and makes tests short and intent-focused.

### 5. Fixtures (dependency injection)

- **`src/fixtures/base.fixture.ts`**  
  - **Base `test`**  
    Extends Playwright’s `test` and injects all page objects and `BurgerMenu`. Tests request only the pages they need (e.g. `loginPage`, `inventoryPage`).

  - **`testWithAuth`**  
    Same as base `test`, but the `page` fixture is overridden to perform login as `standard_user` before the test runs. Used for products, cart, checkout, and burger menu so specs don’t repeat login.

Tests use either `test` (e.g. auth specs) or `testWithAuth` (everything after login).

### 6. Test layout

- **`src/tests/`**  
  One folder per feature: `auth/`, `products/`, `cart/`, `checkout/`, `burger-menu/`. Each contains one or more `*.spec.ts` files.

- **Naming**  
  Describe blocks and test names are in English and describe behaviour (e.g. “should login successfully with standard_user”, “should complete full checkout flow with fixed form data”).

## Design patterns in use

| Pattern / practice        | Where / how |
|---------------------------|-------------|
| Page Object Model         | All pages and BurgerMenu component. |
| Fixtures for DI           | Base fixture and `testWithAuth` for pre-logged-in flow. |
| Single source of truth    | `data/` for users and checkout data; `constants/texts.ts` for UI text. |
| Env-based config          | `BASE_URL`, `CI`, etc. in `.env` / CI variables; no hardcoded URLs in code. |
| No assertions in POM      | Pages expose state and actions; tests do `expect(...)`. |
| Reusable components       | BurgerMenu used across tests that need the menu. |

## Reporting

- **List** reporter: default console output.
- **HTML** reporter: `playwright-report/`; open with `npm run report`.
- On failure: trace, screenshot, and video are stored under `test-results/` for debugging.

## Running tests

- Local: `npm test` (headless), `npm run test:headed`, `npm run test:ui`, `npm run test:debug`.
- By browser: `npx playwright test --project=chromium` or `--project=webkit`.
- CI: set `CI=true` and `BASE_URL` (and optionally other env vars); run `npx playwright test` after `npx playwright install --with-deps chromium webkit` (or the browsers you use).
