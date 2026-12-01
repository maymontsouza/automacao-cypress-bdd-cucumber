export const login = () => {
    cy.visit('/');

    cy.get('[data-test="username"]')
        .should('be.visible')
        .type('standard_user');

    cy.get('[data-test="password"]')
        .should('be.visible')
        .type('secret_sauce');

    cy.get('[data-test="login-button"]')
        .should('be.visible')
        .click();

    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');
};

export function have_text_generic(component, text) {
    cy.get(component).should('have.text', text);
}

export function is_visible_generic(component) {
    cy.get(component).should('be.visible');
}

export function validate_container_page(container) {
    cy.get(container);
}

export function get_and_click_button(button) {
    cy.get(button)
      .should('be.visible')
      .click();
}

export function get_field_and_type(field, type) {
    return cy.get(field)
        .should('be.visible')
        .and('be.enabled')
        .type(type);
}