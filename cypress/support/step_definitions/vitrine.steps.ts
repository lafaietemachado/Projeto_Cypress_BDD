import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { VitrinePage } from '../pages/VitrinePage';

When('ordeno os produtos por {string}', (opcao: string) => {
  VitrinePage.ordenarPor(opcao);
});

Then('os produtos ficam em ordem de {word} {word}', (campo: string, direcao: string) => {
  const lista = (campo === 'nome' ? VitrinePage.nomes() : VitrinePage.precos()) as Cypress.Chainable<
    Array<string | number>
  >;

  lista.then((valores) => {
    const ordenado = [...valores].sort((a, b) =>
      typeof a === 'number' ? (a as number) - (b as number) : String(a).localeCompare(String(b)),
    );
    if (direcao === 'decrescente') ordenado.reverse();
    expect(valores, `produtos em ordem de ${campo} ${direcao}`).to.deep.equal(ordenado);
  });
});

Then('todas as fotos dos produtos são a mesma imagem', () => {
  VitrinePage.fotos().then((fotos: string[]) => {
    expect(new Set(fotos).size, 'quantidade de fotos diferentes').to.equal(1);
  });
});

Then('cada produto tem uma foto diferente', () => {
  VitrinePage.fotos().then((fotos: string[]) => {
    expect(new Set(fotos).size, 'quantidade de fotos diferentes').to.equal(fotos.length);
  });
});
