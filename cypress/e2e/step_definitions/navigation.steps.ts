import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import navigationPage from '../pageobjects/navigationPage';
import productsPage from '../pageobjects/productsPage';
import pricingPage from '../pageobjects/pricingPage';

When('The user opens the {string} dropdown in the top navigation', (name: string) => {
    navigationPage.openDropdown(name);
});

Then('It should contain {string} link', (name: string) => {
    navigationPage.getDropdownLink(name).scrollIntoView().should('be.visible');
});

When('The user clicks {string}', (name: string) => {
    navigationPage.clickMenuLink(name);
});

Then('The browser should navigate to {string} page', (name: string) => {
    cy.url().should('include', name);
});

Then('A grid of products should be displayed', () => {
    productsPage.getProductsGrid().should('be.visible');
});

Then('The {string} section should be visible', (name: string) => {
    pricingPage.getSection(name).should('be.visible');
});

Then('The {string} header link should point to the customer portal', (name: string) => {
    navigationPage.getHeaderLink(name).should('have.attr', 'href').and('include', 'portal.telnyx.com');
});
