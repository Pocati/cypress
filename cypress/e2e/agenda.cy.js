describe('Testes da Agenda de Contatos', () => {

    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    });

    function criarContato(nome) {
        cy.get('input[placeholder="Nome"]').type(nome);
        cy.get('input[placeholder="E-mail"]').type(`hipocrates@teste.com`);
        cy.get('input[placeholder="Telefone"]').type('123456789');
        cy.contains('button', 'Adicionar').click();
    }

    it('Deve adicionar um novo contato', () => {
        criarContato('Teste Cypress');
        cy.contains('Teste Cypress').should('exist');
    });

    it('Deve alterar um contato', () => {
        cy.contains('Teste Cypress')
            .parents('.contato')
            .find('.edit')
            .click();
        cy.get('input[type="text"]').first().clear().type('Teste Editado');
        cy.contains('button', 'Salvar').click();
        cy.contains('Teste Editado').should('be.visible');
    });

    it('Deve remover um contato', () => {
        cy.contains('Teste Cypress')
            .parents('.contato')
            .find('.delete')
            .click();
    });

});