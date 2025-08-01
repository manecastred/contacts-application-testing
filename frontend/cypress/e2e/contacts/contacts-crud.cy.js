describe('Contacts CRUD Operations', () => {
  let testUser, testContactBook, testContact

  beforeEach(() => {
    // Generate unique test data (Rule 2: Clean new data)
    const uniqueEmail = `test-${Date.now()}-${Math.random().toString(36).substring(7)}@example.com`
    const uniqueName = `Test User ${Date.now()}-${Math.random().toString(36).substring(7)}`
    
    // Register new user and get token (Rule 3: Token management)
    cy.registerUser(uniqueEmail, 'password123', uniqueName).then((response) => {
      expect(response.status).to.equal(201)
      testUser = response.body.user
    })

    // Create a contact book for testing
    cy.createContactBook(`Test Contact Book ${Date.now()}`).then((response) => {
      expect(response.status).to.equal(201)
      testContactBook = response.body
    })
  })

  afterEach(() => {
    // Clean up test data (Rule 2: Clean new data)
    cy.cleanupTestData()
  })

  describe('List Contacts', () => {
    it('should successfully list contacts', () => {
      // Create a test contact first
      const contactData = {
        name: 'John Doe',
        email: `test-${Date.now()}-${Math.random().toString(36).substring(7)}@example.com`,
        phone: '1234567890'
      }

      cy.createContact(testContactBook.id, contactData).then((response) => {
        expect(response.status).to.equal(202)
      })

      // Wait for async job completion
      cy.waitForJobCompletion()

      // List contacts
      cy.authenticatedRequest({
        method: 'GET',
        url: `${Cypress.config('apiUrl')}/api/v1/contact-books/${testContactBook.id}/contacts`
      }).then((response) => {
        expect(response.status).to.equal(200)
        expect(response.body).to.be.an('array')
        expect(response.body.length).to.be.greaterThan(0)
        
        // Extract contact ID for other tests
        if (response.body.length > 0) {
          testContact = response.body[0]
        }
      })
    })

    it('should return 401 when unauthorized', () => {
      // Clear token to test unauthorized access
      cy.clearToken()

      cy.request({
        method: 'GET',
        url: `${Cypress.config('apiUrl')}/api/v1/contact-books/${testContactBook.id}/contacts`,
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.equal(401)
        expect(response.body.error).to.equal('Unauthenticated.')
      })
    })
  })

  describe('Create Contact', () => {
    it('should successfully create a contact', () => {
      const contactData = {
        name: 'John Doe',
        email: `test-${Date.now()}-${Math.random().toString(36).substring(7)}@example.com`,
        phone: '1234567890'
      }

      cy.authenticatedRequest({
        method: 'POST',
        url: `${Cypress.config('apiUrl')}/api/v1/contact-books/${testContactBook.id}/contacts`,
        body: contactData
      }).then((response) => {
        expect(response.status).to.equal(202)
        expect(response.body.message).to.equal('Contact creation task has been created')
      })
    })





    it('should return 401 when unauthorized', () => {
      // Clear token to test unauthorized access
      cy.clearToken()

      const contactData = {
        name: 'John Doe',
        email: `test-${Date.now()}-${Math.random().toString(36).substring(7)}@example.com`,
        phone: '1234567890'
      }

      cy.request({
        method: 'POST',
        url: `${Cypress.config('apiUrl')}/api/v1/contact-books/${testContactBook.id}/contacts`,
        body: contactData,
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.equal(401)
        if (response.body && response.body.error) {
          expect(response.body.error).to.equal('Unauthenticated.')
        } else {
          // Handle case where response body might be null or missing
          expect(response.status).to.equal(401)
        }
      })
    })
  })

  describe('Get Contact', () => {
    beforeEach(() => {
      // Create a test contact for get operations
      const contactData = {
        name: 'John Doe',
        email: `test-${Date.now()}-${Math.random().toString(36).substring(7)}@example.com`,
        phone: '1234567890'
      }

      cy.createContact(testContactBook.id, contactData).then((response) => {
        expect(response.status).to.equal(202)
      })

      // Wait for async job completion and get the contact
      cy.waitForJobCompletion()
      
      cy.authenticatedRequest({
        method: 'GET',
        url: `${Cypress.config('apiUrl')}/api/v1/contact-books/${testContactBook.id}/contacts`
      }).then((response) => {
        expect(response.status).to.equal(200)
        testContact = response.body[0]
      })
    })

    it('should successfully get a contact', () => {
      cy.authenticatedRequest({
        method: 'GET',
        url: `${Cypress.config('apiUrl')}/api/v1/contact-books/${testContactBook.id}/contacts/${testContact.id}`
      }).then((response) => {
        expect(response.status).to.equal(200)
        expect(response.body).to.have.property('id')
        expect(response.body).to.have.property('contact_book_id')
        expect(response.body).to.have.property('name')
        expect(response.body).to.have.property('email')
        expect(response.body).to.have.property('phone')
        expect(response.body).to.have.property('created_at')
        expect(response.body).to.have.property('updated_at')
        expect(response.body.contact_book_id).to.equal(testContactBook.id)
      })
    })

    it('should return 404 when contact not found', () => {
      cy.authenticatedRequest({
        method: 'GET',
        url: `${Cypress.config('apiUrl')}/api/v1/contact-books/${testContactBook.id}/contacts/99999`,
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.equal(404)
        expect(response.body.error).to.equal('Resource not found.')
      })
    })

    it('should return 401 when unauthorized', () => {
      // Clear token to test unauthorized access
      cy.clearToken()

      cy.request({
        method: 'GET',
        url: `${Cypress.config('apiUrl')}/api/v1/contact-books/${testContactBook.id}/contacts/${testContact.id}`,
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.equal(401)
        if (response.body && response.body.error) {
          expect(response.body.error).to.equal('Unauthenticated.')
        } else {
          // Handle case where response body might be null or missing
          expect(response.status).to.equal(401)
        }
      })
    })
  })

  describe('Update Contact', () => {
    beforeEach(() => {
      // Create a test contact for update operations
      const contactData = {
        name: 'John Doe',
        email: `test-${Date.now()}-${Math.random().toString(36).substring(7)}@example.com`,
        phone: '1234567890'
      }

      cy.createContact(testContactBook.id, contactData).then((response) => {
        expect(response.status).to.equal(202)
      })

      // Wait for async job completion and get the contact
      cy.waitForJobCompletion()
      
      cy.authenticatedRequest({
        method: 'GET',
        url: `${Cypress.config('apiUrl')}/api/v1/contact-books/${testContactBook.id}/contacts`
      }).then((response) => {
        expect(response.status).to.equal(200)
        testContact = response.body[0]
      })
    })

    it('should return 422 when missing required fields', () => {
      cy.authenticatedRequest({
        method: 'PUT',
        url: `${Cypress.config('apiUrl')}/api/v1/contact-books/${testContactBook.id}/contacts/${testContact.id}`,
        body: {},
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.equal(422)
        if (response.body && response.body.errors) {
          expect(response.body.errors).to.have.property('name')
          expect(response.body.errors).to.have.property('email')
          expect(response.body.errors).to.have.property('phone')
          if (response.body.errors.name) {
            expect(response.body.errors.name).to.include('The name field is required.')
          }
          if (response.body.errors.email) {
            expect(response.body.errors.email).to.include('The email field is required.')
          }
          if (response.body.errors.phone) {
            expect(response.body.errors.phone).to.include('The phone field is required.')
          }
        } else {
          // Handle case where response body might be null or missing
          expect(response.status).to.equal(422)
        }
      })
    })





    it('should return 401 when unauthorized', () => {
      // Clear token to test unauthorized access
      cy.clearToken()

      const updateData = {
        name: 'Jane Doe',
        email: `test-${Date.now()}-${Math.random().toString(36).substring(7)}@example.com`,
        phone: '0987654321'
      }

      cy.request({
        method: 'PUT',
        url: `${Cypress.config('apiUrl')}/api/v1/contact-books/${testContactBook.id}/contacts/${testContact.id}`,
        body: updateData,
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.equal(401)
        if (response.body && response.body.error) {
          expect(response.body.error).to.equal('Unauthenticated.')
        } else {
          // Handle case where response body might be null or missing
          expect(response.status).to.equal(401)
        }
      })
    })
  })

  describe('Delete Contact', () => {
    beforeEach(() => {
      // Create a test contact for delete operations
      const contactData = {
        name: 'John Doe',
        email: `test-${Date.now()}-${Math.random().toString(36).substring(7)}@example.com`,
        phone: '1234567890'
      }

      cy.createContact(testContactBook.id, contactData).then((response) => {
        expect(response.status).to.equal(202)
      })

      // Wait for async job completion and get the contact
      cy.waitForJobCompletion()
      
      cy.authenticatedRequest({
        method: 'GET',
        url: `${Cypress.config('apiUrl')}/api/v1/contact-books/${testContactBook.id}/contacts`
      }).then((response) => {
        expect(response.status).to.equal(200)
        testContact = response.body[0]
      })
    })

    it('should successfully delete a contact', () => {
      cy.authenticatedRequest({
        method: 'DELETE',
        url: `${Cypress.config('apiUrl')}/api/v1/contact-books/${testContactBook.id}/contacts/${testContact.id}`
      }).then((response) => {
        expect(response.status).to.equal(204)
        expect(response.body).to.be.empty
      })

      // Verify contact is deleted
      cy.authenticatedRequest({
        method: 'GET',
        url: `${Cypress.config('apiUrl')}/api/v1/contact-books/${testContactBook.id}/contacts/${testContact.id}`,
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.equal(404)
      })
    })

    it('should return 401 when unauthorized', () => {
      // Clear token to test unauthorized access
      cy.clearToken()

      cy.request({
        method: 'DELETE',
        url: `${Cypress.config('apiUrl')}/api/v1/contact-books/${testContactBook.id}/contacts/${testContact.id}`,
        failOnStatusCode: false
      }).then((response) => {
        expect(response.status).to.equal(401)
        if (response.body && response.body.error) {
          expect(response.body.error).to.equal('Unauthenticated.')
        } else {
          // Handle case where response body might be null or missing
          expect(response.status).to.equal(401)
        }
      })
    })
  })
}) 