import BasePage from './basePage';

class HomePage extends BasePage {
    element = {
        heroHeading: () => cy.get('h1'),
        talkToAnExpertButton: () => cy.get('#hero-headline').parent().find('a[href="/contact-us"]')
    };

    getHeroHeading() {
        return this.element.heroHeading();
    }

    clickTalkToAnExpertButton() {
        this.element.talkToAnExpertButton().click();
    }
}

export default new HomePage();
