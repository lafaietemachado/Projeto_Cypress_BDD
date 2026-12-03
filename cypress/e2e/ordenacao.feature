# language: pt
@vitrine
Funcionalidade: Ordenação da vitrine
  Como cliente
  Quero ordenar os produtos
  Para encontrar mais rápido o que procuro

  Contexto:
    Dado que fiz login com o usuário "standard_user"

  Esquema do Cenário: Ordenar os produtos por <criterio>
    Quando ordeno os produtos por "<opcao>"
    Então os produtos ficam em ordem de <campo> <direcao>

    Exemplos:
      | criterio                | opcao               | campo | direcao      |
      | nome de A a Z           | Name (A to Z)       | nome  | crescente    |
      | nome de Z a A           | Name (Z to A)       | nome  | decrescente  |
      | menor preço primeiro    | Price (low to high) | preço | crescente    |
      | maior preço primeiro    | Price (high to low) | preço | decrescente  |
