# Test Execution — Demonstration

This document describes how to run the test suite and what to expect, for assignment demonstration and reviewers.

## Prerequisites

- Node.js >= 18 (`nvm use` if using .nvmrc)
- Dependencies: `npm install`
- Browsers: `npx playwright install` (Chromium and WebKit)

## How to Run Tests

### Full suite (headless, both browsers)

```bash
npm test
```

- Runs all specs in **Chromium** and **WebKit** (default in `playwright.config.ts`).
- Total: **27 test cases × 2 browsers = 54 runs** (or 28 × 2 if an extra test was added).
- Typical duration: about 1–2 minutes depending on machine and network.

### With visible browser

```bash
npm run test:headed
```

Useful to **demonstrate execution** visually: the browser opens and you see each step (login, add to cart, checkout, etc.).

### Single browser (faster run for demo)

```bash
npx playwright test --project=chromium
```

Runs the same 27 tests in Chromium only (~30–60 seconds).

### Single feature (e.g. Authentication only)

```bash
npx playwright test src/tests/auth/login.spec.ts
```

Runs only auth tests (9 scenarios × 2 browsers).

### UI mode (interactive)

```bash
npm run test:ui
```

Opens Playwright’s UI: pick tests, run, watch traces, and re-run. Good for **live demonstration**.

### Debug mode (step-by-step)

```bash
npm run test:debug
```

Runs with Playwright Inspector so you can step through each action and assertion.

## Expected Output (successful run)

When all tests pass, the console shows something like:

```
Running 54 tests using 2 workers

  ✓  1 [chromium] › src/tests/auth/login.spec.ts:12:7 › Authentication › should login successfully with standard_user
  ✓  2 [chromium] › src/tests/auth/login.spec.ts:21:7 › Authentication › should login successfully with problem_user
  ...
  ✓ 54 [webkit] › src/tests/products/products.spec.ts:55:15 › Products page › should sort products by Name (A to Z)

  54 passed (1m 20s)
```

Exact counts depend on the current number of tests; the structure (list of files, describe blocks, test names) is what you use to show **test execution**.

## HTML Report (for demonstration)

After any run:

```bash
npm run report
```

- Opens the last **HTML report** in the browser (`playwright-report/`).
- Shows: passed/failed, duration, and for each test the list of steps (e.g. “Navigate to …”, “Click …”, “Expect …”).
- Use this to **explain test execution** and coverage: which features are tested and what each test does.

## Failure artifacts

If a test fails:

- **Screenshot** and **video** are saved under `test-results/`.
- **Trace** can be opened with:  
  `npx playwright show-trace test-results/<path-to-trace.zip>`

These help when explaining debugging or showing how failures are captured.

## Suggested way to demonstrate (for the assignment)

1. **Live run:**  
   `npm run test:headed` and show one full flow (e.g. login → products → cart → checkout) in the browser.

2. **Full suite:**  
   Run `npm test` and show the final summary (e.g. “54 passed”) and/or the list of test names in the console.

3. **Report:**  
   Run `npm run report` and walk through the HTML report: features (auth, products, cart, checkout, burger menu), test names, and step-by-step execution for 1–2 examples.

4. **Optional:**  
   Use `npm run test:ui` to run a single test (e.g. full checkout) and show the trace/steps in the UI.

This gives both a **demonstration of test execution** and a clear view of **what** is tested and **how** it runs.
