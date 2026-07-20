import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import homePage from '../pageobjects/homePage';
import pages from '../../fixtures/pages.json';
import contactPage from '../pageobjects/contactPage';

Given('The user opens the {string} page', (pageName: string) => {
    homePage.open((pages as Record<string, string>)[pageName]);
});

Then("The browser tab title should mention 'Telnyx'", () => {
    cy.title().should('include', 'Telnyx');
});
Then("The main hero heading should read 'Infrastructure for real-time agents'", () => {
    homePage.getHeroHeading().should('have.text', 'Infrastructure for real-time agents');
});

When("The user clicks the 'Talk to an expert' button in the hero", () => {
    homePage.clickTalkToAnExpertButton();
});
Then('The browser should navigate to the contact-us page', () => {
    cy.url().should('include', 'contact-us');
});
Then("The contact page heading 'Talk to an expert' should be visible", () => {
    contactPage.getFormHeading().should('be.visible');
});
