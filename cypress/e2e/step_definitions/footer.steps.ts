import { Then } from '@badeball/cypress-cucumber-preprocessor';
import footerPage from '../pageobjects/footerPage';

Then('The footer should contain the {string} link', (name: string) => {
    footerPage.getFooterLink(name).should('be.visible');
});
