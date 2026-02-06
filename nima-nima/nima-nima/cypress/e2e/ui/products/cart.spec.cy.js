// cypress/e2e/ui/products/cart.spec.cy.js

describe('Amazon Cart Functionality', () => {
  const productToSearch = 'Kindle Paperwhite';

  before(() => {
    // Charger les données de test une seule fois
    cy.fixture('products').as('productsData');
  });

  beforeEach(() => {
    cy.visit('/');
    // Réinitialiser le panier avant chaque test (assure-toi que cette commande personnalisée existe)
    cy.clearCart();
  });

  it('should add a product to cart successfully', function () {
    // Rechercher un produit
    cy.searchProduct(productToSearch);

    cy.pause(); // Pause manuelle pour debug si nécessaire

    // Sélectionner le premier résultat de recherche
    cy.get('[data-component-type="s-search-result"]')
      .first()
      .find('h2 a') // plus robuste que les classes longues
      .click();

    // Ajouter au panier
    cy.get('#add-to-cart-button').click();

    // Vérifier la confirmation
    cy.get('#NATC_SMART_WAGON_CONF_MSG_SUCCESS')
      .should('contain', 'Added to Cart');

    // Aller dans le panier
    cy.get('#nav-cart').click();

    // Vérifier que le produit est dans le panier
    cy.get('.sc-list-item-content')
      .should('contain', productToSearch);
  });

  it('should update product quantity in cart', function () {
    // Ajouter un produit au panier
    cy.addProductToCart(productToSearch);

    // Aller dans le panier
    cy.get('#nav-cart').click();

    // Changer la quantité
    cy.get('.a-dropdown-prompt')
      .first()
      .click();
    cy.get('#quantity_2').click();

    // Vérifier que la quantité a été mise à jour
    cy.get('.a-dropdown-prompt')
      .first()
      .should('contain', '2');
  });

  it('should remove product from cart', function () {
    // Ajouter un produit au panier
    cy.addProductToCart(productToSearch);

    // Aller dans le panier
    cy.get('#nav-cart').click();

    // Supprimer le produit
    cy.get('[data-action="delete"]')
      .first()
      .click();

    // Vérifier que le panier est vide
    cy.get('.sc-empty-cart-header')
      .should('contain', 'Your Amazon Cart is empty');
  });
});
