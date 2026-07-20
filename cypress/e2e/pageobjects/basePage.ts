export default class BasePage {
    open(path: string, options?: Partial<Cypress.VisitOptions>) {
        cy.visit(path, options);
    }
}
