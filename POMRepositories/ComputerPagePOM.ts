import { BaseClass } from "./BaseClass";

class ComputerPagePOM extends BaseClass {

    computers: any;
    notebooks: any;
    laptop: any;
    addToCart: any;

    constructor(page: any) {
    super(page);

    this.computers = page.getByRole('link', { name: 'Computers' }).first();
    this.notebooks = page.getByRole('link', { name: 'Notebooks' });
    this.laptop = page.getByRole('link', { name: '14.1-inch Laptop'}).last();
    this.addToCart = page.locator('input#add-to-cart-button-31');
}
    async selectNotebook() {
        await this.computers.hover();
        await this.notebooks.click();
    }

    async selectLaptop() {
        await this.laptop.click();
    }

   async clickAddToCart() {
    await this.addToCart.click();
}
}

export { ComputerPagePOM };