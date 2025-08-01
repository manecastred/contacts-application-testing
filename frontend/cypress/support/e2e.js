// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'

// Alternatively you can use CommonJS syntax:
// require('./commands')

// Global configuration
Cypress.on('uncaught:exception', (err, runnable) => {
  // returning false here prevents Cypress from
  // failing the test on uncaught exceptions
  return false
})

// Disable screenshots and videos for faster test runs
Cypress.Screenshot.defaults({
  screenshotOnRunFailure: false,
})

// Global beforeEach hook for test isolation
beforeEach(() => {
  // Clear any stored data from previous tests
  cy.clearLocalStorage()
  cy.clearCookies()
  
  // Clear any stored tokens
  if (Cypress.env('authToken')) {
    cy.clearEnv('authToken')
  }
})

// Global afterEach hook for cleanup
afterEach(() => {
  // Clean up any test data created during the test
  cy.cleanupTestData()
}) 