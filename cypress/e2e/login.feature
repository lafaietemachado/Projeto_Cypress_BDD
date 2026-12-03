# language: pt
@login
Funcionalidade: Login na loja
  Como cliente da Swag Labs
  Quero entrar com meu usuário e senha
  Para ver os produtos e fazer compras

  Contexto:
    Dado que estou na página de login

  @smoke
  Cenário: Entrar com usuário e senha válidos
    Quando faço login com o usuário "standard_user" e a senha "secret_sauce"
    Então vejo a vitrine de produtos

  Esquema do Cenário: Mostrar mensagem de erro quando o login não é permitido: <situacao>
    Quando faço login com o usuário "<usuario>" e a senha "<senha>"
    Então vejo a mensagem de erro "<mensagem>"
    E continuo na página de login

    Exemplos:
      | situacao          | usuario         | senha        | mensagem                                                                  |
      | usuário bloqueado | locked_out_user | secret_sauce | Epic sadface: Sorry, this user has been locked out.                       |
      | senha errada      | standard_user   | senha_errada | Epic sadface: Username and password do not match any user in this service |
      | usuário vazio     |                 | secret_sauce | Epic sadface: Username is required                                        |
      | senha vazia       | standard_user   |              | Epic sadface: Password is required                                        |

  Cenário: Sair da conta pelo menu
    Dado que fiz login com o usuário "standard_user"
    Quando saio da conta pelo menu
    Então volto para a página de login

  Cenário: Não acessar a vitrine sem estar logado
    Quando tento abrir a vitrine direto pelo endereço
    Então vejo a mensagem de erro "Epic sadface: You can only access '/inventory.html' when you are logged in."
