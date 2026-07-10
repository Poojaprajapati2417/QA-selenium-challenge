# QA Selenium Challenge

Savyre QA Automation assessment platform. Candidates write **Selenium WebDriver + Mocha** end-to-end tests against a small React + Vite demo app.

> Stack: Node.js · React · Vite · selenium-webdriver · Mocha · Chai · Chrome (Selenium Manager)  
> Do **not** use Playwright.

## Install

```bash
npm install
```

## Run the app

Start the Vite dev server bound to `127.0.0.1:5173` (preferred for e2e reliability):

```bash
npm run dev:e2e
```

The app is available at [http://127.0.0.1:5173](http://127.0.0.1:5173).

**Demo credentials:** `qa_user` / `selenium123`

## Run Selenium tests

With the app already running on port 5173 (separate terminal):

```bash
npm run test:e2e
```

Or headless (CI-friendly):

```bash
# Windows PowerShell
$env:HEADLESS="true"; npm run test:e2e

# bash
HEADLESS=true npm run test:e2e
```

On `main`, `npm run test:e2e` must exit `0` when the app is already running.

### Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Vite dev server |
| `npm run dev:e2e` | Vite on `127.0.0.1:5173` |
| `npm run start:e2e` | Alias for `dev:e2e` |
| `npm run build` | Production build |
| `npm run preview` | Preview build on `127.0.0.1:5173` |
| `npm run test:e2e` | Mocha + selenium-webdriver suite |

### Environment variables

| Variable | Description | Default |
|----------|-------------|---------|
| `BASE_URL` | App URL for tests | `http://127.0.0.1:5173` |
| `SELENIUM_BASE_URL` | Alternate base URL (same role as `BASE_URL`) | `http://127.0.0.1:5173` |
| `HEADLESS` | Set to `true` for headless Chrome | unset |
| `CI` | Set to `1` to force headless Chrome | unset |

## App flows (automatable)

1. **Login** — username/password → success message / dashboard  
2. **Add item** — add an item to the list → item visible  
3. **Submit form** — fill contact fields → submit → confirmation visible  

All interactive elements expose stable `data-testid` selectors.

## Assessment branches

This repository is used for **Savyre QA Selenium assessments**.

Task branches follow:

```text
feature/qa-selenium/{slug}/v{N}
```

Examples:

- `feature/qa-selenium/login-flow/v1`
- `feature/qa-selenium/add-item-flow/v1`
- `feature/qa-selenium/submit-form-flow/v1`

On a task branch, one flow’s Selenium coverage is intentionally missing. Candidates add tests under `tests/**/*.spec.js` so `npm run test:e2e` passes.

See [`.savyre/README.md`](.savyre/README.md) for the metadata contract.

## Project layout

```text
src/                 React app
tests/
  helpers/driver.js  Shared WebDriver helper
  *.spec.js          Mocha + Selenium specs
.savyre/             Assessment metadata
```
