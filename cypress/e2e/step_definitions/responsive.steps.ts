import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import navigationPage from '../pageobjects/navigationPage';

Given('The viewport is set to mobile', () => {
    cy.viewport(390, 844);
});

When("The user taps the 'Open menu' button", () => {
    navigationPage.openMobileMenu();
});

Then('The mobile navigation drawer should open', () => {
    navigationPage.getMobileDrawer().should('have.attr', 'data-state', 'open');
});
