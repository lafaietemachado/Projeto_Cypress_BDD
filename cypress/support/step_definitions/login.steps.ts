import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { LoginPage } from '../pages/LoginPage';
import { VitrinePage } from '../pages/VitrinePage';

Given('que estou na página de login', () => {
  LoginPage.abrir();
});

Given('que fiz login com o usuário {string}', (usuario: string) => {
  cy.login(usuario);
  VitrinePage.abrir();
  VitrinePage.validarQueEstaAberta();
});

When('faço login com o usuário {string} e a senha {string}', (usuario: string, senha: string) => {
  LoginPage.entrar(usuario, senha);
});

When('saio da conta pelo menu', () => {
  VitrinePage.sair();
});

When('tento abrir a vitrine direto pelo endereço', () => {
  VitrinePage.abrir();
});

Then('vejo a vitrine de produtos', () => {
  VitrinePage.validarQueEstaAberta();
});

Then('vejo a mensagem de erro {string}', (mensagem: string) => {
  LoginPage.mensagemDeErro().should('be.visible').and('have.text', mensagem);
});

Then('continuo na página de login', () => {
  LoginPage.validarQueEstaAberta();
});

Then('volto para a página de login', () => {
  LoginPage.validarQueEstaAberta();
  cy.getCookie('session-username').should('not.exist');
});
