import { Then } from '@badeball/cypress-cucumber-preprocessor';
import contactPage from '../pageobjects/contactPage';

Then('The sales email {string} should be visible', (email: string) => {
    contactPage.getSalesEmail().should('be.visible').and('contain.text', email);
});

Then('At least one contact phone number should be listed', () => {
    contactPage.getPhoneLink().should('have.length.at.least', 1);
});

Then('The reCAPTCHA notice should be visible', () => {
    contactPage.getRecaptchaNotice().should('be.visible');
});

Then('The {string} link should be present', (name: string) => {
    contactPage.getPolicyLink(name).should('exist');
});
