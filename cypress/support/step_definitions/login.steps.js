import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("que tenho um usuário cadastrado via comando", () => {
    // Busca dados do cypress.env.json para garantir consistência
    const email = Cypress.env('userEmail');
    const nome = Cypress.env('userName');
    const senha = Cypress.env('userPassword');
    
    cy.cadastrarUsuario(email, nome, senha);
});

When("eu preencho o email {string} e a senha {string} na tela de login", (email, senha) => {
    // .first() seleciona os campos de login que aparecem primeiro no código do site
    cy.get('input[placeholder="Informe seu e-mail"]').first().type(email, { force: true });
    cy.get('input[placeholder="Informe sua senha"]').first().type(senha, { force: true });
});

When("clico no botão \"Acessar\"", () => {
    cy.get('button').contains('Acessar').click({ force: true });
});

Then("devo ser redirecionado para a área logada", () => {
    cy.url().should('include', '/home');
    cy.get('#textName').should('be.visible');
});