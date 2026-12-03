# language: pt
@checkout
Funcionalidade: Finalizar compra
  Como cliente
  Quero informar meus dados e confirmar o pedido
  Para concluir a minha compra

  Contexto:
    Dado que fiz login com o usuário "standard_user"

  @smoke
  Esquema do Cenário: Comprar e conferir o resumo com imposto de 8%: <produtos>
    Dado que tenho no carrinho os produtos "<produtos>"
    Quando sigo para o checkout
    E informo nome "Lafaiete", sobrenome "Machado" e CEP "05180-330"
    Então o resumo mostra subtotal "<subtotal>", imposto "<imposto>" e total "<total>"
    Quando confirmo o pedido
    Então vejo a confirmação "Thank you for your order!"
    E o carrinho fica vazio

    Exemplos:
      | produtos                                       | subtotal | imposto | total  |
      | Sauce Labs Backpack                            | 29.99    | 2.40    | 32.39  |
      | Sauce Labs Backpack, Sauce Labs Bike Light     | 39.98    | 3.20    | 43.18  |
      | Sauce Labs Bolt T-Shirt, Sauce Labs Onesie     | 23.98    | 1.92    | 25.90  |

  Esquema do Cenário: Exigir os dados obrigatórios do cliente: <campo>
    Dado que tenho no carrinho os produtos "Sauce Labs Backpack"
    Quando sigo para o checkout
    E informo nome "<nome>", sobrenome "<sobrenome>" e CEP "<cep>"
    Então vejo a mensagem de erro "<mensagem>"

    Exemplos:
      | campo     | nome     | sobrenome | cep       | mensagem                       |
      | nome      |          | Machado   | 05180-330 | Error: First Name is required  |
      | sobrenome | Lafaiete |           | 05180-330 | Error: Last Name is required   |
      | CEP       | Lafaiete | Machado   |           | Error: Postal Code is required |

  Cenário: Cancelar o checkout e voltar ao carrinho sem perder os produtos
    Dado que tenho no carrinho os produtos "Sauce Labs Bolt T-Shirt"
    Quando sigo para o checkout
    E cancelo o checkout
    Então estou no carrinho
    E o ícone do carrinho mostra 1 item
