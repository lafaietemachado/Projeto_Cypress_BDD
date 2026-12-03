# language: pt
@bug-conhecido
Funcionalidade: Defeitos conhecidos
  Estes cenários comprovam que o defeito existe e servem de exemplo de como
  um bug vira evidência automatizada: se um dia ele for corrigido, o teste avisa
  e o cenário pode voltar para a suíte normal.

  Cenário: Todas as fotos da vitrine aparecem iguais para o problem_user
    Dado que fiz login com o usuário "problem_user"
    Então todas as fotos dos produtos são a mesma imagem

  Cenário: Para o standard_user cada produto tem a sua própria foto
    Dado que fiz login com o usuário "standard_user"
    Então cada produto tem uma foto diferente

  Cenário: Subtotal do pedido aparece com erro de arredondamento (encontrado por este projeto)
    # Defeito encontrado na primeira execução da automação: a soma dos preços
    # usa ponto flutuante sem arredondar. $49.99 + $7.99 deveria mostrar $57.98.
    # O imposto e o total saem certos; só o subtotal fica com casas decimais a mais.
    Dado que fiz login com o usuário "standard_user"
    E que tenho no carrinho os produtos "Sauce Labs Fleece Jacket, Sauce Labs Onesie"
    Quando sigo para o checkout
    E informo nome "Lafaiete", sobrenome "Machado" e CEP "05180-330"
    Então o subtotal aparece como "Item total: $57.980000000000004"
