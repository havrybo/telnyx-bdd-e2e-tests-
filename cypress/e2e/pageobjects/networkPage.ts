import BasePage from './basePage';

class NetworkPage extends BasePage {
    element = {
        heading: (text: string) => cy.contains('h1', text),
        coverage: () => cy.contains(/global coverage/i)
    };

    getHeading(text: string) {
        return this.element.heading(text);
    }

    getCoverage() {
        return this.element.coverage();
    }
}

export default new NetworkPage();
