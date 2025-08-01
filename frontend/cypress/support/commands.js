// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

// Custom command to generate unique test data
Cypress.Commands.add('generateUniqueEmail', () => {
  const timestamp = Date.now()
  const random = Math.random().toString(36).substring(7)
  return `test-${timestamp}-${random}@example.com`
})

Cypress.Commands.add('generateUniqueName', () => {
  const timestamp = Date.now()
  const random = Math.random().toString(36).substring(7)
  return `Test User ${timestamp}-${random}`
})

// Custom command to register a new user (Rule 2: Clean new data)
Cypress.Commands.add('registerUser', (email, password, name = null) => {
  const userName = name || `Test User ${Date.now()}-${Math.random().toString(36).substring(7)}`
  
  return cy.request({
    method: 'POST',
    url: `${Cypress.config('apiUrl')}/api/v1/register`,
    body: {
      name: userName,
      email: email,
      password: password,
      password_confirmation: password
    },
    failOnStatusCode: false
  }).then((response) => {
    if (response.status === 201) {
      // Store the token for authenticated requests (Rule 3: Token management)
      Cypress.env('authToken', response.body.token)
      Cypress.env('currentUser', response.body.user)
    }
    return response
  })
})

// Custom command to login a user (Rule 2: Clean new data, Rule 3: Token management)
Cypress.Commands.add('loginUser', (email, password) => {
  cy.request({
    method: 'POST',
    url: `${Cypress.config('apiUrl')}/api/v1/login`,
    body: {
      email: email,
      password: password
    },
    failOnStatusCode: false
  }).then((response) => {
    if (response.status === 200) {
      // Store the token for authenticated requests
      Cypress.env('authToken', response.body.token)
      Cypress.env('currentUser', response.body.user)
    }
    return response
  })
})

// Custom command to clear stored token (Rule 3: Token management)
Cypress.Commands.add('clearToken', () => {
  Cypress.env('authToken', null)
  Cypress.env('currentUser', null)
  cy.log('Authentication tokens cleared')
})

// Custom command to make authenticated API requests
Cypress.Commands.add('authenticatedRequest', (options) => {
  const token = Cypress.env('authToken')
  
  if (!token) {
    throw new Error('No authentication token available. Please login or register first.')
  }
  
  return cy.request({
    ...options,
    headers: {
      ...options.headers,
      'Authorization': `Bearer ${token}`,
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    }
  })
})

// Custom command to create a contact book
Cypress.Commands.add('createContactBook', (name = null) => {
  const bookName = name || `Test Contact Book ${Date.now()}`
  
  return cy.authenticatedRequest({
    method: 'POST',
    url: `${Cypress.config('apiUrl')}/api/v1/contact-books`,
    body: {
      name: bookName
    }
  })
})

// Custom command to create a contact
Cypress.Commands.add('createContact', (contactBookId, contactData) => {
  const defaultContact = {
    name: `Test Contact ${Date.now()}`,
    email: `test-${Date.now()}-${Math.random().toString(36).substring(7)}@example.com`,
    phone: '1234567890'
  }
  
  const contact = { ...defaultContact, ...contactData }
  
  return cy.authenticatedRequest({
    method: 'POST',
    url: `${Cypress.config('apiUrl')}/api/v1/contact-books/${contactBookId}/contacts`,
    body: contact
  })
})

// Custom command to cleanup test data (Rule 2: Clean new data, Rule 3: Token management)
Cypress.Commands.add('cleanupTestData', () => {
  cy.log('Cleaning up test data...')
  
  // Clear stored authentication data (Rule 3: Token management)
  cy.clearToken()
  
  // Clear any other stored test data
  Cypress.env('currentUser', null)
  
  // Note: In a real implementation, you might want to:
  // 1. Delete test contacts
  // 2. Delete test contact books  
  // 3. Delete test users
  // 4. Clear any test data from the database
  // This would require backend cleanup endpoints or database cleanup scripts
})

// Custom command to wait for async job completion
Cypress.Commands.add('waitForJobCompletion', (maxWaitTime = 30000) => {
  // Wait for async jobs to complete (like contact creation/update)
  cy.wait(8000) // Increased wait time for async jobs to reduce 500 errors
})

// Override existing commands
Cypress.Commands.overwrite('visit', (originalFn, url, options) => {
  // Add custom logic before visiting pages
  return originalFn(url, options)
}) 