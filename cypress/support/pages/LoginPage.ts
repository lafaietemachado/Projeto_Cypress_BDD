/** Tela de login (https://www.saucedemo.com/). */
export const LoginPage = {
  abrir() {
    cy.visit('/');
  },

  entrar(usuario: string, senha: string) {
    if (usuario) cy.get('[data-test="username"]').type(usuario);
    if (senha) cy.get('[data-test="password"]').type(senha, { log: false });
    cy.get('[data-test="login-button"]').click();
  },

  mensagemDeErro() {
    return cy.get('[data-test="error"]');
  },

  validarQueEstaAberta() {
    cy.location('pathname').should('eq', '/');
    cy.get('[data-test="login-button"]').should('be.visible');
  },
};
