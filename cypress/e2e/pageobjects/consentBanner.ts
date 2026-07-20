import BasePage from './basePage';

class ConsentBanner extends BasePage {
    element = {
        banner: () => cy.get('#onetrust-banner-sdk', { timeout: 20000 }),
        cookiesSettingsButton: () => cy.get('#onetrust-pc-btn-handler'),
        confirmChoicesButton: () => cy.get('.save-preference-btn-handler')
    };

    getBanner() {
        return this.element.banner();
    }

    reject() {
        this.element.banner().should('be.visible');
        this.element.cookiesSettingsButton().click();
        return this.element.confirmChoicesButton().click();
    }
}

export default new ConsentBanner();
