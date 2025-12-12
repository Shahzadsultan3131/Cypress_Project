# AI_USAGE.md

## How AI was used
- **Generate tests**: AI helped scaffold the two test specs and suggested reliable selectors and setup/teardown.
- **Refactor selectors**: Suggested using `data-test` attributes and small page object to centralize selectors.
- **Write edge cases**: AI proposed adding reload/persistence checks and API stubbing to make flows deterministic.
- **Validate strategy**: AI suggested stability mechanisms like clearing localStorage and handling `uncaught:exception`.

## What AI did well
- Produced readable test skeletons quickly.
- Suggested appropriate Cypress APIs like `cy.intercept`, `cy.reload`, and custom commands.

## What needed manual correction
- Verified that the demo app uses the exact network endpoints — these may differ; intercepts should be adjusted to the app's real endpoints.
- Tuned selectors to match the actual DOM if `data-test` attributes are not present.

## Notes
- Always review generated tests against the real application and adjust network paths, selectors, and timing as necessary.
