import { When, Then } from "@badeball/cypress-cucumber-preprocessor";

When("clico no botão \"Extrato\"", () => {
    cy.get('#btn-EXTRATO').click({ force: true });
});

Then("o saldo exibido deve ser maior ou igual a 1000", () => {
    // Captura o texto do saldo disponível
    cy.get('#textBalanceAvailable').invoke('text').then((textoSaldo) => {
        // Remove caracteres não numéricos (R$, pontos, espaços) para converter em número
        // No BugBank o saldo vem como "Saldo disponível R$ 1.000,00"
        const valorNumerico = parseFloat(textoSaldo.replace(/[^\d,]/g, '').replace(',', '.'));
        
        // Validação: deve ser maior ou igual a 1000
        expect(valorNumerico).to.be.at.least(1000);
    });
});