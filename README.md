# Minimal Cypress E2E Automation Setup

## What is included
- Project structure for a small Cypress setup.
- Two E2E tests:
  - `todo.critical.cy.js` — critical flow: add a todo, mark complete, verify persistence.
  - `todo.api-dependent.cy.js` — API-dependent flow with `cy.intercept` stubbing.
- Minimal page object `cypress/pages/todo.page.js`.
- `AI_USAGE.md` explaining how AI was used.
- `cypress.config.js`, support files, and a sample fixture.

## How to run locally
1. Install dependencies:
   ```bash
   npm install
   ```
2. Open Cypress UI:
   ```bash
   npm run test
   ```
   Or run headless:
   ```bash
   npm run cy:run
   ```

## Test strategy (summary)
- Keep selectors reliable: use `data-test` attributes where available (preferred).
- Make tests deterministic:
  - Clear localStorage before critical test.
  - Stub network requests with `cy.intercept` for API-dependent tests.
- Stability mechanisms:
  - `Cypress.on('uncaught:exception', () => false)` to avoid unrelated app JS errors failing tests.
  - Use aliases and `cy.wait('@alias')` to synchronize network-driven actions.

## Scaling & CI
- Split tests by folder/smoke/regression. Use tagging and Cypress `specPattern`.
- Run headless in CI (GitHub Actions / GitLab CI), capture artifacts, fail on new flaky tests.
- Use retries in CI only after investigating flaky behavior.
