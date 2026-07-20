import BasePage from './basePage';

class NotFoundPage extends BasePage {
    element = {
        notFoundMessage: () => cy.contains(/404|doesn.t exist|page not found/i),
        homeLink: () => cy.contains('a', /back to home|home/i)
    };

    getNotFoundMessage() {
        return this.element.notFoundMessage();
    }

    getHomeLink() {
        return this.element.homeLink();
    }
}

export default new NotFoundPage();
