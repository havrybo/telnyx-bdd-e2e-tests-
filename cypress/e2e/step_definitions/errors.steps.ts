import { Given, Then } from '@badeball/cypress-cucumber-preprocessor';
import notFoundPage from '../pageobjects/notFoundPage';
import pages from '../../fixtures/pages.json';

Given('The user opens an invalid product URL', () => {
    notFoundPage.open((pages as Record<string, string>).invalidProduct, { failOnStatusCode: false });
});

Then('A not-found message should be visible', () => {
    notFoundPage.getNotFoundMessage().should('be.visible');
});

Then('A link back to the home page should be available', () => {
    notFoundPage.getHomeLink().should('be.visible');
});
