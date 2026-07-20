import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import pricingPage from '../pageobjects/pricingPage';

When("The user clicks the {string} entry under 'Jump to category'", (name: string) => {
    pricingPage.clickJumpCategory(name);
});

Then('The Messaging pricing table should be visible', () => {
    pricingPage.getMessagingTable().should('be.visible');
});
