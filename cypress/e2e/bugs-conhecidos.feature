# language: pt
@bug-conhecido
Funcionalidade: Defeitos conhecidos (usuário problem_user)
  A Swag Labs tem um usuário de teste com defeitos de propósito.
  Estes cenários comprovam que o defeito existe e servem de exemplo de como
  um bug vira evidência automatizada: se um dia ele for corrigido, o teste avisa.

  Cenário: Todas as fotos da vitrine aparecem iguais para o problem_user
    Dado que fiz login com o usuário "problem_user"
    Então todas as fotos dos produtos são a mesma imagem

  Cenário: Para o standard_user cada produto tem a sua própria foto
    Dado que fiz login com o usuário "standard_user"
    Então cada produto tem uma foto diferente
