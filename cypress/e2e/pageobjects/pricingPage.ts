import BasePage from './basePage';

class PricingPage extends BasePage {
    element = {
        section: (name: string) => cy.contains(new RegExp(name, 'i')),
        jumpCategoryEntry: (name: string) => cy.contains('a', name),
        messagingTable: () => cy.contains('Messaging API pricing')
    };

    getSection(name: string) {
        return this.element.section(name);
    }

    clickJumpCategory(name: string) {
        return this.element.jumpCategoryEntry(name).click();
    }

    getMessagingTable() {
        return this.element.messagingTable();
    }
}

export default new PricingPage();
