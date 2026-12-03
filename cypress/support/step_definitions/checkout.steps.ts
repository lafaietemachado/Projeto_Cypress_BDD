import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { VitrinePage } from '../pages/VitrinePage';
import { CheckoutPage } from '../pages/CheckoutPage';

When('sigo para o checkout', () => {
  VitrinePage.abrirCarrinho();
  CheckoutPage.iniciar();
});

When('informo nome {string}, sobrenome {string} e CEP {string}', (nome: string, sobrenome: string, cep: string) => {
  CheckoutPage.preencherDados(nome, sobrenome, cep);
});

When('cancelo o checkout', () => {
  CheckoutPage.cancelar();
});

When('confirmo o pedido', () => {
  CheckoutPage.finalizar();
});

Then(
  'o resumo mostra subtotal {string}, imposto {string} e total {string}',
  (subtotal: string, imposto: string, total: string) => {
    CheckoutPage.subtotal().should('have.text', `Item total: $${subtotal}`);
    CheckoutPage.imposto().should('have.text', `Tax: $${imposto}`);
    CheckoutPage.total().should('have.text', `Total: $${total}`);
  },
);

Then('vejo a confirmação {string}', (mensagem: string) => {
  CheckoutPage.confirmacao().should('have.text', mensagem);
});

Then('estou no carrinho', () => {
  cy.location('pathname').should('eq', '/cart.html');
});

Then('o subtotal aparece como {string}', (texto: string) => {
  CheckoutPage.subtotal().should('have.text', texto);
});
