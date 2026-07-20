import BasePage from './basePage';

class NavigationPage extends BasePage {
    element = {
        dropdownTrigger: (name: string) => cy.contains('button', name),
        openMenu: () => cy.get('[role="menu"]'),
        headerLink: (name: string) => cy.contains('a', name),
        openMenuButton: () => cy.contains('button', 'Open menu'),
        mobileDrawer: () => cy.get('#main-menu')
    };

    openDropdown(name: string) {
        return this.element.dropdownTrigger(name).click();
    }

    getDropdownLink(name: string) {
        return this.element.openMenu().contains('a', name);
    }

    clickMenuLink(name: string) {
        return this.element.openMenu().contains('a', name).click();
    }

    getHeaderLink(name: string) {
        return this.element.headerLink(name);
    }

    openMobileMenu() {
        return this.element.openMenuButton().click();
    }

    getMobileDrawer() {
        return this.element.mobileDrawer();
    }
}

export default new NavigationPage();
