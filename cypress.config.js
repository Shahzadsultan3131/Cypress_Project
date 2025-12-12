import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'https://demo.playwright.dev',
    specPattern: 'cypress/e2e/**/*.cy.{js,ts}',
    supportFile: 'cypress/support/index.js',
    fixturesFolder: 'cypress/fixtures'
  },
  video: false,
  screenshotsFolder: 'cypress/screenshots',
})
