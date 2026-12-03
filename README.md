# 🌲 Projeto Cypress BDD: testes E2E com Cucumber em português

[![Testes E2E](https://github.com/lafaietemachado/Projeto_Cypress_BDD/actions/workflows/testes-e2e.yml/badge.svg)](https://github.com/lafaietemachado/Projeto_Cypress_BDD/actions/workflows/testes-e2e.yml)
[![Relatório](https://img.shields.io/badge/relat%C3%B3rio-ver%20online-23D96C?logo=cucumber&logoColor=white)](https://lafaietemachado.github.io/Projeto_Cypress_BDD/)

Projeto de portfólio com **25 cenários BDD** escritos em português (Dado / Quando / Então) e automatizados com **Cypress + Cucumber** na [Swag Labs](https://www.saucedemo.com), uma loja virtual feita para treino de automação.

**Autor:** Lafaiete Rodrigues Machado, QA Engineer · [LinkedIn](https://www.linkedin.com/in/lafaietemachado)

> 📊 **Relatório da última execução (Cucumber):** https://lafaietemachado.github.io/Projeto_Cypress_BDD/

---

## 🎯 O que este projeto mostra

| Competência | Onde aparece |
|---|---|
| **BDD de verdade**: cenários legíveis por qualquer pessoa do time, em português | `cypress/e2e/*.feature` |
| Esquema do Cenário com tabela de exemplos (teste orientado a dados) | login, ordenação e checkout |
| Técnicas de teste: partição de equivalência e campos obrigatórios | `login.feature`, `checkout.feature` |
| Validação de regra de negócio (imposto de 8% e totais do pedido) | `checkout.feature` |
| Bug documentado como teste automatizado | `bugs-conhecidos.feature` |
| Page Objects + login com `cy.session` (rápido e sem repetir código) | `cypress/support/` |
| CI/CD com relatório publicado | `.github/workflows/testes-e2e.yml` |

## 🧰 Tecnologias

- **Cypress** + **TypeScript**
- **Cucumber** ([@badeball/cypress-cucumber-preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor)) com Gherkin em português (`# language: pt`)
- **GitHub Actions**: roda no Chrome a cada push e nos dias úteis
- **GitHub Pages**: publica o relatório do Cucumber da última execução

## ✅ Cenários (25)

| Funcionalidade | Cenários |
|---|---|
| **Login** (7) | login válido · usuário bloqueado · senha errada · usuário vazio · senha vazia · sair pelo menu · bloquear acesso à vitrine sem login |
| **Carrinho** (4) | adicionar vários produtos · remover da vitrine · conferir nome e preço no carrinho · carrinho mantido após recarregar a página |
| **Ordenação** (4) | nome A→Z · nome Z→A · menor preço · maior preço |
| **Checkout** (7) | compra completa com 3 combinações de produtos conferindo subtotal, imposto e total · nome, sobrenome e CEP obrigatórios · cancelar e voltar ao carrinho |
| **Bugs conhecidos** (3) | 🐞 **subtotal com erro de arredondamento** (defeito real, encontrado por esta automação) · fotos repetidas para o `problem_user` · cada produto com foto própria para o `standard_user` |

Exemplo de cenário (`checkout.feature`):

```gherkin
Esquema do Cenário: Comprar e conferir o resumo com imposto de 8%: <produtos>
  Dado que tenho no carrinho os produtos "<produtos>"
  Quando sigo para o checkout
  E informo nome "Lafaiete", sobrenome "Machado" e CEP "05180-330"
  Então o resumo mostra subtotal "<subtotal>", imposto "<imposto>" e total "<total>"
  Quando confirmo o pedido
  Então vejo a confirmação "Thank you for your order!"
  E o carrinho fica vazio

  Exemplos:
    | produtos                                    | subtotal | imposto | total |
    | Sauce Labs Backpack                         | 29.99    | 2.40    | 32.39 |
    | Sauce Labs Backpack, Sauce Labs Bike Light  | 39.98    | 3.20    | 43.18 |
    | Sauce Labs Bolt T-Shirt, Sauce Labs Onesie  | 23.98    | 1.92    | 25.90 |
```

## 🐞 Bug encontrado pela automação

Na primeira execução, o cenário de compra com **Sauce Labs Fleece Jacket ($49.99) + Sauce Labs Onesie ($7.99)** falhou:

| | Valor |
|---|---|
| **Esperado** | `Item total: $57.98` |
| **Obtido** | `Item total: $57.980000000000004` |

**Causa provável:** a loja soma os preços em ponto flutuante (JavaScript) e mostra o subtotal sem arredondar para 2 casas. O imposto e o total aparecem certos, então o erro é só na exibição do subtotal.

**O que foi feito:** o defeito foi registrado como cenário em `bugs-conhecidos.feature`, que comprova o comportamento atual. Se a loja corrigir, esse cenário falha e avisa que o bug foi resolvido. O fluxo de compra principal segue validado com outras combinações de produtos.

## 📁 Estrutura

```
├── .github/workflows/testes-e2e.yml       # Pipeline: tipagem → testes no Chrome → relatório no Pages
├── cypress/
│   ├── e2e/                               # Cenários BDD (.feature, em português)
│   ├── fixtures/                          # Usuários e catálogo de produtos
│   └── support/
│       ├── pages/                         # Page Objects (Login, Vitrine, Checkout)
│       ├── step_definitions/              # Código de cada passo Dado/Quando/Então
│       └── e2e.ts                         # Comando cy.login com cy.session
└── cypress.config.ts
```

## ▶️ Como executar

Pré-requisito: **Node.js 18 ou superior**.

```bash
git clone https://github.com/lafaietemachado/Projeto_Cypress_BDD.git
cd Projeto_Cypress_BDD
npm install

npm test             # todos os cenários (modo headless)
npm run test:smoke   # só os cenários marcados com @smoke
npm run cy:open      # abre o Cypress para ver os testes rodando
```

O relatório do Cucumber é gerado em `relatorio/index.html`.

## 💡 Decisões de projeto

- **Cenários em português e no nível de negócio**: descrevem o que o cliente faz e espera, sem detalhes técnicos. Os seletores ficam nos Page Objects.
- **Seletores estáveis** (`data-test`), que não quebram quando o layout muda.
- **Login com `cy.session`**: o login é feito uma vez por usuário e reaproveitado, e cada cenário começa com o carrinho limpo.
- **Tags** (`@smoke`, `@login`, `@checkout`, `@bug-conhecido`) para rodar só uma parte da suíte.
