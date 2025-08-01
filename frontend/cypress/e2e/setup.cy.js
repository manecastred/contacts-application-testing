describe('Cypress Setup Test', () => {
  it('should be able to visit the application', () => {
    cy.visit('/')
    cy.get('body').should('be.visible')
  })

  it('should be able to make API requests', () => {
    cy.request({
      method: 'GET',
      url: `${Cypress.config('apiUrl')}/api/v1/user`,
      failOnStatusCode: false
    }).then((response) => {
      // Should get 401 Unauthorized since we're not authenticated
      expect(response.status).to.equal(401)
    })
  })

  it('should generate unique test data', () => {
    const email1 = `test-${Date.now()}-${Math.random().toString(36).substring(7)}@example.com`
    const email2 = `test-${Date.now()}-${Math.random().toString(36).substring(7)}@example.com`
    const name1 = `Test User ${Date.now()}-${Math.random().toString(36).substring(7)}`
    const name2 = `Test User ${Date.now()}-${Math.random().toString(36).substring(7)}`
    
    expect(email1).to.not.equal(email2)
    expect(name1).to.not.equal(name2)
  })
}) 