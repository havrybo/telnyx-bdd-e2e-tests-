import BasePage from './basePage';

class FooterPage extends BasePage {
    element = {
        footer: () => cy.get('footer'),
        footerLink: (name: string) => cy.get('footer').contains('a', name)
    };

    getFooter() {
        return this.element.footer();
    }

    getFooterLink(name: string) {
        return this.element.footerLink(name);
    }
}

export default new FooterPage();
