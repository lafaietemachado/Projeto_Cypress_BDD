import { LoginPage } from './pages/LoginPage';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      /** Faz login uma vez e reaproveita a sessão nos próximos cenários (cy.session). */
      login(usuario: string): Chainable<void>;
    }
  }
}

Cypress.Commands.add('login', (usuario: string) => {
  cy.fixture('usuarios').then(({ senha }) => {
    cy.session(
      usuario,
      () => {
        LoginPage.abrir();
        LoginPage.entrar(usuario, senha);
        cy.location('pathname').should('eq', '/inventory.html');
      },
      {
        validate() {
          cy.getCookie('session-username').should('exist');
        },
      },
    );
  });
});

// A loja de demonstração carrega scripts de terceiros que às vezes lançam erros
// sem relação com o teste. Ignoramos só esses erros, os da aplicação continuam derrubando o teste.
Cypress.on('uncaught:exception', (erro) => {
  if (/backtrace|ResizeObserver|Failed to fetch/i.test(erro.message)) return false;
  return undefined;
});
