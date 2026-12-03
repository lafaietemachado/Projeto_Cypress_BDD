# language: pt
@carrinho
Funcionalidade: Carrinho de compras
  Como cliente logado
  Quero colocar e tirar produtos do carrinho
  Para montar o meu pedido

  Contexto:
    Dado que fiz login com o usuário "standard_user"

  @smoke
  Cenário: Adicionar produtos e ver a quantidade no ícone do carrinho
    Quando adiciono ao carrinho os produtos:
      | produto                 |
      | Sauce Labs Backpack     |
      | Sauce Labs Bike Light   |
      | Sauce Labs Bolt T-Shirt |
    Então o ícone do carrinho mostra 3 itens

  Cenário: Remover um produto direto da vitrine
    Dado que adicionei ao carrinho o produto "Sauce Labs Backpack"
    E que adicionei ao carrinho o produto "Sauce Labs Onesie"
    Quando removo da vitrine o produto "Sauce Labs Backpack"
    Então o ícone do carrinho mostra 1 item

  Cenário: Conferir no carrinho os produtos escolhidos com nome e preço
    Dado que adicionei ao carrinho o produto "Sauce Labs Fleece Jacket"
    E que adicionei ao carrinho o produto "Sauce Labs Bike Light"
    Quando abro o carrinho
    Então o carrinho lista os produtos com seus preços:
      | produto                  | preco  |
      | Sauce Labs Fleece Jacket | $49.99 |
      | Sauce Labs Bike Light    | $9.99  |

  Cenário: O carrinho continua com os produtos depois de recarregar a página
    Dado que adicionei ao carrinho o produto "Sauce Labs Backpack"
    Quando recarrego a página
    Então o ícone do carrinho mostra 1 item
