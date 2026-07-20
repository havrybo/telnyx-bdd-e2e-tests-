import { Then } from '@badeball/cypress-cucumber-preprocessor';
import networkPage from '../pageobjects/networkPage';

Then('The network heading {string} should be visible', (text: string) => {
    networkPage.getHeading(text).should('be.visible');
});

Then('Global coverage content should be visible', () => {
    networkPage.getCoverage().should('exist');
});
