import { When, Then } from '@badeball/cypress-cucumber-preprocessor';
import consentBanner from '../pageobjects/consentBanner';

When('The user rejects non-essential cookies', () => {
    consentBanner.reject();
});

Then('The consent banner should not be visible', () => {
    consentBanner.getBanner().should('not.be.visible');
});
