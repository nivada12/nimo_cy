describe('Mock Amazon Product API', () => {
  it('should load mock product details', () => {
    cy.fixture('products.json').then((product) => {
      expect(product).to.have.property('title')
      expect(product).to.have.property('price')
      expect(product.id).to.eq('B08N5KWB9H')
    })
  })
})
