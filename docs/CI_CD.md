# CI/CD Pipeline

This document describes the **CI/CD pipeline** that runs the existing Playwright E2E tests seamlessly on every push and pull request. It satisfies the assignment requirement to *provide a comprehensive CI/CD pipeline to facilitate the seamless execution of existing tests*.

---

## Overview

- **Platform:** GitHub Actions
- **Workflow file:** [`.github/workflows/playwright.yml`](../.github/workflows/playwright.yml)
- **Triggers:** Push and pull requests to `main` or `master`
- **Job:** Install dependencies → Install browsers → Run all tests (Chromium + WebKit) → Upload reports and results as artifacts

No manual steps are required: push or open a PR and the pipeline runs automatically.

---

## Pipeline Steps

| Step | Action |
|------|--------|
| 1. Checkout | Clone the repository |
| 2. Setup Node.js | Use Node version from `.nvmrc` (e.g. 22), with npm cache |
| 3. Install dependencies | `npm ci` for a clean, reproducible install |
| 4. Install Playwright browsers | `npx playwright install --with-deps chromium webkit` (installs system dependencies and browsers) |
| 5. Run tests | `npx playwright test` with `CI=true` and `BASE_URL` set in the workflow |
| 6. Upload artifacts | HTML report always; test-results (screenshots, traces, videos) on failure |

---

## Environment Variables (CI)

The workflow sets:

- **`CI=true`** — Enables CI behaviour in `playwright.config.ts`: retries (2), single worker, `forbidOnly` so `.only` is not allowed.
- **`BASE_URL=https://www.saucedemo.com`** — Application under test. Can be overridden in the workflow or via GitHub repository variables for staging.

No `.env` file is needed in CI; all config is via workflow `env` or repository secrets/variables.

---

## Artifacts

After each run:

- **playwright-report** — HTML report (always uploaded, 7 days retention). Download from the Actions run and open `index.html` to inspect results and traces.
- **test-results** — Screenshots, videos, traces for failed tests only (uploaded on failure, 7 days retention). Use for debugging.

To download: open the workflow run in the **Actions** tab → scroll to **Artifacts** → download and unzip.

---

## Running the Same Flow Locally (CI-like)

To mimic CI locally (same browsers, same env):

```bash
export CI=true
export BASE_URL=https://www.saucedemo.com
npm ci
npx playwright install --with-deps chromium webkit
npx playwright test
```

---

## Customisation

- **Branches:** Edit `on.push.branches` and `on.pull_request.branches` in `.github/workflows/playwright.yml` to run on other branches.
- **Node version:** Change `.nvmrc` or set `node-version` in the "Setup Node.js" step.
- **Browsers:** Add or remove projects (e.g. `firefox`) in `playwright.config.ts` and in the install step (`playwright install --with-deps chromium webkit firefox`).
- **BASE_URL / secrets:** Use GitHub **Settings → Secrets and variables → Actions** to set `BASE_URL` or other vars for private/staging URLs without hardcoding.

---

## Summary

The pipeline provides **seamless execution** of all existing tests: one workflow file, automatic runs on push/PR, consistent environment (Node, browsers, env vars), and downloadable reports and failure artifacts for debugging. No extra setup is required once the repo is on GitHub.
