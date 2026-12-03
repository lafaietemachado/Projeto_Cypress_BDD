import { DataTable, Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { VitrinePage } from '../pages/VitrinePage';
import { CheckoutPage } from '../pages/CheckoutPage';

Given('que adicionei ao carrinho o produto {string}', (produto: string) => {
  VitrinePage.adicionar(produto);
});

Given('que tenho no carrinho os produtos {string}', (lista: string) => {
  lista.split(',').map((p) => p.trim()).forEach((p) => VitrinePage.adicionar(p));
});

When('adiciono ao carrinho os produtos:', (tabela: DataTable) => {
  tabela.hashes().forEach(({ produto }) => VitrinePage.adicionar(produto));
});

When('removo da vitrine o produto {string}', (produto: string) => {
  VitrinePage.remover(produto);
});

When('abro o carrinho', () => {
  VitrinePage.abrirCarrinho();
});

When('recarrego a página', () => {
  cy.reload();
});

Then('o ícone do carrinho mostra {int} item/itens', (quantidade: number) => {
  VitrinePage.iconeDoCarrinho().should('have.text', String(quantidade));
});

Then('o carrinho lista os produtos com seus preços:', (tabela: DataTable) => {
  const esperado = tabela.hashes();
  CheckoutPage.itensDoCarrinho().should('have.length', esperado.length);
  esperado.forEach(({ produto, preco }) => {
    CheckoutPage.itensDoCarrinho()
      .contains('[data-test="inventory-item-name"]', produto)
      .parents('[data-test="inventory-item"]')
      .find('[data-test="inventory-item-price"]')
      .should('have.text', preco);
  });
});

Then('o carrinho fica vazio', () => {
  VitrinePage.iconeDoCarrinho().should('not.exist');
});
