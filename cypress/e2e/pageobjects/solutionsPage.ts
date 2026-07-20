import BasePage from './basePage';

class SolutionsPage extends BasePage {
    element = {
        heroHeading: (text: string) => cy.contains('h1', text),
        button: (name: string) => cy.contains('a', new RegExp(name, 'i'))
    };

    getHeroHeading(text: string) {
        return this.element.heroHeading(text);
    }

    getButton(name: string) {
        return this.element.button(name);
    }
}

export default new SolutionsPage();
