
import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given('que acesso a página de login', () => {
    cy.visit('/');

    cy.get('[data-test="login-button"]')
        .should('be.visible');
});

When('tento entrar com credenciais inválidas', () => {
    cy.get('[data-test="username"]')
        .type('standard_user');

    cy.get('[data-test="password"]')
        .type('senha_invalida_123');

    cy.get('[data-test="login-button"]')
        .click();
});

Then('a aplicação informa que as credenciais são inválidas', () => {
    cy.get('[data-test="error"]')
        .should('be.visible')
        .and('contain.text', 'Username and password do not match');

    cy.url().should('not.include', '/inventory.html');
});
