Cypress.Commands.add('searchProduct', (productName) => {
  cy.get('#twotabsearchtextbox').type(productName)
  cy.get('#nav-search-submit-button').click()
})

Cypress.Commands.add('addToCart', (productIndex = 0) => {
  cy.get('[data-component-type="s-search-result"]').eq(productIndex).click()
  cy.get('#add-to-cart-button').click()
  cy.get('#NATC_SMART_WAGON_CONF_MSG_SUCCESS').should('contain', 'Ajouté au panier')
})


Cypress.Commands.add('addProductToCart', (productName) => {
  cy.searchProduct(productName);
  cy.get('[data-component-type="s-search-result"]')
    .first()
    .find('h2 a')
    .click();
  cy.get('#add-to-cart-button').click();
  cy.get('#attachSiNoCoverage').click({ force: true }); // Fermer la popup de garantie si présente
});


// Ajout dans cypress/support/commands.js
Cypress.Commands.add('addProductToCart', (productName) => {
  cy.searchProduct(productName);
  cy.get('[data-component-type="s-search-result"]')
    .first()
    .within(() => {
      cy.get('h2 a').click();
    });
  cy.get('#add-to-cart-button').click();
});

Cypress.Commands.add('clearCart', () => {
  cy.get('#nav-cart').click();
  cy.get('body').then(($body) => {
    if ($body.find('[data-action="delete"]').length > 0) {
      cy.get('[data-action="delete"]').each(($el) => {
        cy.wrap($el).click();
      });
    }
  });
  cy.visit('/');
});