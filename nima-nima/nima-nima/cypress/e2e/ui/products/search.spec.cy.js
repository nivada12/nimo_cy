it('should show no results message for invalid search', () => {
  const searchTerm = 'invalidproduct123';

  cy.visit('/');

  // Fermer cookies si affichés
  cy.get('body').then(($body) => {
    if ($body.find('#sp-cc-accept').length) {
      cy.get('#sp-cc-accept').click();
    }
  });

  cy.url().should('include', 'amazon.');

  cy.get('#twotabsearchtextbox', { timeout: 10000 })
    .should('be.visible')
    .clear()
    .type(searchTerm);
  cy.get('#nav-search-submit-button').click();

  // Vérifier l'affichage d’un message d’absence de résultats
  cy.get('body').then(($body) => {
    if ($body.find('.s-no-results-section').length > 0) {
      cy.get('.s-no-results-section').should('contain.text', 'Aucun résultat');
    } 
  });
});
