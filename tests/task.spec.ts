import { test, expect } from '@playwright/test';

test.describe.serial('End to end testing of the website', () => {

    let page: any;

    test.beforeAll('Launching application', async ({ browser }) => {

        const context = await browser.newContext();
        page = await context.newPage();
        await page.goto('https://demowebshop.tricentis.com/');
    });

    test('Books - Verify first product', async () => {

        await page.getByRole('link', { name: 'Books' }).click();

        const firstBook = page.locator('.product-title a').first();
        const bookName = await firstBook.textContent();

        await firstBook.click();

        await expect(page.locator('.product-name h1'))
            .toHaveText(bookName!.trim());

        await page.locator('.header-logo a').click();
    });

    test('Computers -> Accessories - Verify first product', async () => {

        await page.getByRole('link', { name: 'Computers' }).hover();

        await page.getByRole('link', { name: 'Accessories' }).click();

        const firstAccessory = page.locator('.product-title a').first();
        const accessoryName = await firstAccessory.textContent();

        await firstAccessory.click();

        await expect(page.locator('.product-name h1'))
            .toHaveText(accessoryName!.trim());

        await page.locator('.header-logo a').click();
    });

    test('Electronics - Verify first product', async () => {

        await page.getByRole('link', { name: 'Electronics' }).click();

        const firstElectronic = page.locator('.product-title a').first();
        const electronicName = await firstElectronic.textContent();

        await firstElectronic.click();

        await expect(page.locator('.product-name h1'))
            .toHaveText(electronicName!.trim());
    });

});