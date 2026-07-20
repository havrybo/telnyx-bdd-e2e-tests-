import { Then } from '@badeball/cypress-cucumber-preprocessor';
import solutionsPage from '../pageobjects/solutionsPage';

Then('The hero heading {string} should be visible', (text: string) => {
    solutionsPage.getHeroHeading(text).should('be.visible');
});

Then('The {string} button should be visible', (name: string) => {
    solutionsPage.getButton(name).should('be.visible');
});
