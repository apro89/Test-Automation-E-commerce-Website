# Assignment Deliverable: Test Execution & Framework Explanation

This document addresses the assignment requirements:

1. **Demonstrate the test execution** and provide a detailed explanation of the **framework structure**, **test architecture**, and **design patterns** used (sections 1–4 below).
2. **Document assumptions and limitations** of the framework and tests → see **[ASSUMPTIONS_AND_LIMITATIONS.md](ASSUMPTIONS_AND_LIMITATIONS.md)** for the full list.
3. **Comprehensive CI/CD pipeline** for seamless execution of existing tests → see **[CI_CD.md](CI_CD.md)** and workflow [`.github/workflows/playwright.yml`](../.github/workflows/playwright.yml).

---

## 1. Demonstrating Test Execution

### How to run the tests

From the project root, after `npm install` and `npx playwright install`:

| Goal | Command |
|------|--------|
| Run all tests (Chromium + WebKit, headless) | `npm test` |
| Run with visible browser (for live demo) | `npm run test:headed` |
| Run in interactive UI | `npm run test:ui` |
| Open last HTML report | `npm run report` |

Full instructions, expected output, and suggested demo flow are in **[TEST_EXECUTION.md](TEST_EXECUTION.md)**.

### What is executed

- **Test count:** 27 test cases, run in **Chromium** and **WebKit** (54 runs in total by default).
- **Features covered:** Authentication (9), Products (6), Cart (4), Checkout (4), Burger menu (4).
- **Reports:** Console (list reporter), HTML report (`npm run report`), and on failure: screenshot, video, and trace in `test-results/`.

To **demonstrate execution**, run `npm test` and show the console summary, then run `npm run report` and walk through the HTML report (test names, steps, and results).

---

## 2. Framework Structure

The project uses **Playwright** with **TypeScript** and a clear folder structure so that tests stay short, data and text are centralized, and CI/CD can use environment variables.

High-level layout:

```
src/
├── config/         Environment (BASE_URL, CI, etc.) via dotenv
├── constants/       UI texts (texts.ts) and URL patterns (urls.ts)
├── data/            Test data: users (users.ts), checkout form (checkout.ts)
├── factories/       PageFactory: create page instances by type (inventory, cart, checkout…)
├── pages/           Page Object Model: one class per screen (Login, Inventory, Cart, Checkout steps, Complete)
├── components/      Reusable UI: BurgerMenu (open/close, All Items, About, Logout, Reset App State)
├── fixtures/        Playwright fixtures: base test + testWithAuth (pre-logged-in)
└── tests/           Specs by feature: auth/, products/, cart/, checkout/, burger-menu/
```

- **Config** and **constants** are used by both the app and Playwright config; no hardcoded URLs or UI strings in tests.
- **Data** holds credentials and checkout form data; tests import from here.
- **Pages** and **components** encapsulate locators and actions; **factories** provide the right page instance.
- **Fixtures** inject pages and optional auth; **tests** only call high-level actions and assertions.

A more detailed breakdown (config, data, constants, POM, fixtures, test layout) is in **[FRAMEWORK.md](FRAMEWORK.md)**.

---

## 3. Test Architecture

### Layers

1. **Configuration layer**  
   `playwright.config.ts` and `src/config/env.ts`: base URL, CI flag, browsers (Chromium, WebKit). Driven by env (e.g. `.env` or CI variables).

2. **Data layer**  
   `src/data/`: users and passwords, checkout form (first name, last name, postal code). Tests never hardcode this data.

3. **Constants layer**  
   `src/constants/texts.ts` and `urls.ts`: all UI strings (titles, errors, buttons, menu items) and URL patterns for assertions. Single source of truth for expectations.

4. **Page / component layer**  
   `src/pages/*` and `src/components/BurgerMenu.ts`: locators and actions (login, add to cart, fill form, open menu, etc.). No assertions inside pages or components.

5. **Factory layer**  
   `src/factories/PageFactory.ts`: creates the correct page object (e.g. `inventory`, `cart`, `checkout-step-one`) so tests use a single entry point (`pages.create("inventory")`).

6. **Fixture layer**  
   `src/fixtures/base.fixture.ts`: extends Playwright `test` and adds:
   - **`test`** — injects `pages` and `burgerMenu`; used for auth (no pre-login).
   - **`testWithAuth`** — same, but `page` is overridden to log in as `standard_user` before each test; used for products, cart, checkout, burger menu.

7. **Test layer**  
   `src/tests/**/*.spec.ts`: describe blocks by feature; test names describe behaviour. Tests only orchestrate: create pages via factory, call page/component actions, and perform `expect(...)`.

### Test organisation

- **auth/** — login (success for 5 users, locked out, invalid credentials, missing username/password).
- **products/** — products page title and list, sort dropdown default, sort by name (A–Z, Z–A) and price (low–high, high–low).
- **cart/** — add one/multiple items, badge count, remove item, cart page content (buttons, item details).
- **checkout/** — full checkout flow (form → overview → complete → Back Home), cancel from step one (back to cart), cancel from step two (back to inventory), Back Home from completion page.
- **burger-menu/** — open/close menu and visible items (including Reset App State), All Items, About (saucelabs.com), Logout.

Scenarios in **Cucumber/Gherkin** form are in **[SCENARIOS_CUCUMBER.md](SCENARIOS_CUCUMBER.md)**.

---

## 4. Design Patterns Used

| Pattern / practice | Where and how |
|--------------------|----------------|
| **Page Object Model (POM)** | Every main screen is a class in `src/pages/` (Login, Inventory, Cart, Checkout steps, Complete). Shared UI (burger menu) is in `src/components/BurgerMenu.ts`. Locators and actions live there; tests stay high-level. |
| **Dependency injection via fixtures** | Base fixture provides `pages` (factory) and `burgerMenu`. Tests request what they need; Playwright creates and injects it. No manual `new LoginPage(page)` in specs. |
| **Authenticated fixture** | `testWithAuth` runs login once before each test. Avoids repeating login in every products/cart/checkout/burger spec and keeps tests focused. |
| **Single source of truth** | `src/data/` for users and checkout data; `src/constants/texts.ts` and `urls.ts` for all UI text and URL patterns. One place to update when the app or copy changes. |
| **Environment-based config** | `BASE_URL`, `CI`, etc. come from env (`.env` or CI). No hardcoded URLs or environment-specific logic in test code. |
| **No assertions in POM** | Page and component methods perform actions and expose state (e.g. locators); all `expect(...)` are in test files. Clear separation: “how to do” vs “what to check”. |
| **Reusable components** | BurgerMenu is used from any page that has the menu. Same pattern could be used for header, footer, or other shared widgets. |
| **Page factory** | One factory creates the right page type from a string (e.g. `"checkout-step-one"`). Tests depend on the factory and page types, not on concrete constructors. |

These are described in more detail in **[FRAMEWORK.md](FRAMEWORK.md)** (including the “Design patterns in use” section).

---

## 5. Summary

- **Test execution:** Run `npm test` (and optionally `npm run test:headed` or `npm run test:ui`), then `npm run report`. Use [TEST_EXECUTION.md](TEST_EXECUTION.md) for step-by-step demonstration.
- **Framework structure:** Layered: config → data → constants → pages/components → factory → fixtures → tests. See [FRAMEWORK.md](FRAMEWORK.md) for full structure.
- **Test architecture:** Seven layers from config to specs; tests are grouped by feature (auth, products, cart, checkout, burger menu). Scenario list in [SCENARIOS_CUCUMBER.md](SCENARIOS_CUCUMBER.md).
- **Design patterns:** POM, fixtures (including authenticated fixture), single source of truth, env-based config, no assertions in POM, reusable components, page factory. See [FRAMEWORK.md](FRAMEWORK.md) and the table above.

- **Assumptions and limitations** are documented in **[ASSUMPTIONS_AND_LIMITATIONS.md](ASSUMPTIONS_AND_LIMITATIONS.md)** (application and users, test data, environment, CI/CD, functional and technical limitations, maintenance). This fulfils the requirement to *document any assumptions or limitations of the test automation framework and tests*.

Together, this document and the linked docs provide the **demonstration of test execution**, the **detailed explanation of framework structure, test architecture, and design patterns**, and the **documented assumptions and limitations** required by the assignment.
