Cypress.Commands.add('cadastrarUsuario', (email, nome, senha) => {
    cy.visit('/');
    cy.get('button').contains('Registrar').click({ force: true }); 

    // O BugBank duplica campos no DOM; o uso de .last() garante que pegamos o formulário de cadastro
    cy.get('input[placeholder="Informe seu e-mail"]').last().type(email, { force: true });
    cy.get('input[placeholder="Informe seu Nome"]').type(nome, { force: true });
    cy.get('input[placeholder="Informe sua senha"]').last().type(senha, { force: true });
    cy.get('input[placeholder="Informe a confirmação da senha"]').type(senha, { force: true });
    
    cy.get('#toggleAddBalance').click({ force: true });
    cy.get('button').contains('Cadastrar').click({ force: true });
    cy.get('#btnCloseModal').click({ force: true });
});