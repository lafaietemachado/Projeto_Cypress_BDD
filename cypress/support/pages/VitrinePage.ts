import produtos from '../../fixtures/produtos.json';

type NomeProduto = keyof typeof produtos;

function idDo(produto: string): string {
  const item = produtos[produto as NomeProduto];
  if (!item) throw new Error(`Produto "${produto}" não está cadastrado em fixtures/produtos.json`);
  return item.id;
}

/** Vitrine de produtos (inventory.html) e cabeçalho com o carrinho e o menu. */
export const VitrinePage = {
  abrir() {
    cy.visit('/inventory.html', { failOnStatusCode: false });
  },

  validarQueEstaAberta() {
    cy.location('pathname').should('eq', '/inventory.html');
    cy.get('[data-test="title"]').should('have.text', 'Products');
  },

  adicionar(produto: string) {
    cy.get(`[data-test="add-to-cart-${idDo(produto)}"]`).click();
  },

  remover(produto: string) {
    cy.get(`[data-test="remove-${idDo(produto)}"]`).click();
  },

  ordenarPor(opcao: string) {
    cy.get('[data-test="product-sort-container"]').select(opcao);
  },

  nomes() {
    return cy.get('[data-test="inventory-item-name"]').then(($el) => Cypress._.map($el, 'innerText'));
  },

  precos() {
    return cy
      .get('[data-test="inventory-item-price"]')
      .then(($el) => Cypress._.map($el, (e) => Number(e.innerText.replace('$', ''))));
  },

  fotos() {
    return cy.get('img.inventory_item_img').then(($el) => Cypress._.map($el, (e) => (e as HTMLImageElement).src));
  },

  iconeDoCarrinho() {
    return cy.get('[data-test="shopping-cart-badge"]');
  },

  abrirCarrinho() {
    cy.get('[data-test="shopping-cart-link"]').click();
  },

  sair() {
    cy.get('#react-burger-menu-btn').click();
    cy.get('[data-test="logout-sidebar-link"]').click();
  },
};
