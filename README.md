
# Automação de Testes E2E com Cypress e BDD

Projeto de automação de testes funcionais End-to-End (E2E), desenvolvido com Cypress, JavaScript e Cucumber, aplicando a escrita de cenários BDD em Gherkin.

A aplicação utilizada para os testes é o [SauceDemo](https://www.saucedemo.com/), que simula um e-commerce.

## Objetivo

Demonstrar a automação de um fluxo de compra, validando a interação do usuário com a aplicação e o resultado esperado do processo.

O projeto está em evolução, com foco em boas práticas de automação, organização de código e integração contínua.

## Tecnologias utilizadas

- Cypress
- JavaScript
- Cucumber / Gherkin
- Node.js e npm
- Git e GitHub

## Cenário automatizado

### Fluxo de compra

O cenário implementado realiza as seguintes operações:

1. Acessa a aplicação e realiza o login.
2. Adiciona quatro produtos ao carrinho.
3. Remove um dos produtos.
4. Inicia o processo de checkout.
5. Preenche os dados solicitados.
6. Valida os três produtos restantes.
7. Finaliza a compra.
8. Verifica a mensagem de confirmação.

O cenário foi escrito em português utilizando Gherkin.

## Estrutura do projeto

- `cypress/e2e/features/`: cenários de teste em Gherkin.
- `cypress/e2e/step_definitions/`: implementação dos passos.
- `cypress/support/commands.js`: funções auxiliares utilizadas pelos testes.
- `cypress.config.js`: configurações do Cypress.
- `package.json`: dependências e scripts do projeto.

## Como executar

### 1. Clonar o repositório

`git clone https://github.com/maymontsouza/automacao-cypress-bdd-cucumber.git`

### 2. Acessar a pasta

`cd automacao-cypress-bdd-cucumber`

### 3. Instalar as dependências

`npm ci`

### 4. Abrir o Cypress

`npx cypress open`

### 5. Executar os testes pelo terminal

`npx cypress run`

**Observação:** o projeto utiliza uma versão antiga do Cypress. A compatibilidade com versões recentes do Node.js ainda precisa ser validada.

## Melhorias planejadas

- [ ] Refatorar os cenários BDD.
- [ ] Eliminar esperas fixas.
- [ ] Organizar melhor as funções auxiliares.
- [ ] Implementar cenários positivos e negativos.
- [ ] Melhorar a independência e a confiabilidade dos testes.
- [ ] Adicionar relatórios e evidências de execução.
- [ ] Configurar integração contínua com GitHub Actions.
- [ ] Atualizar as dependências após validar a compatibilidade.

## Autora

**Mayara Monteiro de Souza**

Quality Assurance | Testes Manuais e Automatizados

[GitHub](https://github.com/maymontsouza)
