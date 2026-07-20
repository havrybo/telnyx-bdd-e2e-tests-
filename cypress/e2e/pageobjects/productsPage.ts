import BasePage from './basePage';

class ProductsPage extends BasePage {
    element = {
        productsGrid: () => cy.contains('span', 'Communications').closest('.grid-container')
    };

    getProductsGrid() {
        return this.element.productsGrid();
    }
}

export default new ProductsPage();
