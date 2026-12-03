/** Carrinho (cart.html) e as etapas do checkout. */
export const CheckoutPage = {
  itensDoCarrinho() {
    return cy.get('[data-test="inventory-item"]');
  },

  iniciar() {
    cy.get('[data-test="checkout"]').click();
  },

  preencherDados(nome: string, sobrenome: string, cep: string) {
    if (nome) cy.get('[data-test="firstName"]').type(nome);
    if (sobrenome) cy.get('[data-test="lastName"]').type(sobrenome);
    if (cep) cy.get('[data-test="postalCode"]').type(cep);
    cy.get('[data-test="continue"]').click();
  },

  cancelar() {
    cy.get('[data-test="cancel"]').click();
  },

  subtotal() {
    return cy.get('[data-test="subtotal-label"]');
  },

  imposto() {
    return cy.get('[data-test="tax-label"]');
  },

  total() {
    return cy.get('[data-test="total-label"]');
  },

  finalizar() {
    cy.get('[data-test="finish"]').click();
  },

  confirmacao() {
    return cy.get('[data-test="complete-header"]');
  },
};
