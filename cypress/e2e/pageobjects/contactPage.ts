import BasePage from './basePage';

class ContactPage extends BasePage {
    element = {
        formHeading: () => cy.contains('h1', 'Talk to an expert'),
        salesEmail: () => cy.contains('sales@telnyx.com'),
        phoneLink: () => cy.get('a[href^="tel:"]'),
        recaptchaNotice: () => cy.contains('This site is protected by reCAPTCHA'),
        policyLink: (name: string) => cy.contains('a', name)
    };

    getFormHeading() {
        return this.element.formHeading();
    }

    getSalesEmail() {
        return this.element.salesEmail();
    }

    getPhoneLink() {
        return this.element.phoneLink();
    }

    getRecaptchaNotice() {
        return this.element.recaptchaNotice();
    }

    getPolicyLink(name: string) {
        return this.element.policyLink(name);
    }
}

export default new ContactPage();
