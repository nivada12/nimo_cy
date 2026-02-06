describe('Amazon Login', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.get('#nav-link-accountList').click()
    cy.url().should('include', '/ap/signin') // optionnel mais utile
  })

  it('should login with valid credentials', () => {
    cy.fixture('users').then((users) => {
      cy.get('#ap_email_login', { timeout: 10000 }).should('be.visible').type(users.valid.email)
      cy.get('.a-button-input').click()
      cy.get('#ap_password', { timeout: 10000 }).should('be.visible').type(users.valid.password)
      cy.get('#signInSubmit').click()
      cy.get('#nav-link-accountList-nav-line-1').should('contain', 'Bonjour')
    })
  })

  it('should show error with invalid password', () => {
    cy.fixture('users').then((users) => {
      cy.get('#ap_email_login', { timeout: 10000 }).should('be.visible').type(users.invalid.email)
      cy.get('.a-button-input').click()

      cy.get('#ap_password', { timeout: 10000 }).should('be.visible').type(users.invalid.password)
      cy.get('#signInSubmit').click()

      // Attendre l'apparition d'une erreur quelconque
      cy.get('#invalid-email-alert > .a-box-inner > .a-alert-content', { timeout: 10000 })
        .should('be.visible')
        .and('contain.text', 'Invalid email address') // adapter selon le message exact
    })
  })
})
