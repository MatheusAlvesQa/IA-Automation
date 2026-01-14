import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("que estou na página inicial", () => {
    cy.visit("/");
});

When("eu clico em \"Registrar\"", () => {
    cy.get('button').contains('Registrar').click({ force: true });
});

When("preencho o email {string}, nome {string}, senha {string} e confirmação {string}", (email, nome, senha, conf) => {
    cy.get('input[placeholder="Informe seu e-mail"]').last().type(email, { force: true });
    cy.get('input[placeholder="Informe seu Nome"]').type(nome, { force: true });
    cy.get('input[placeholder="Informe sua senha"]').last().type(senha, { force: true });
    cy.get('input[placeholder="Informe a confirmação da senha"]').type(conf, { force: true });
});

When("ativo a opção de criar conta com saldo", () => {
    cy.get('#toggleAddBalance').click({ force: true });
});

When("clico em \"Cadastrar\"", () => {
    cy.get('button').contains('Cadastrar').click({ force: true });
});

Then("o cadastro deve ser realizado com sucesso", () => {
    cy.get('#modalText').should('contain', 'foi criada com sucesso');
    cy.get('#btnCloseModal').click({ force: true });
});