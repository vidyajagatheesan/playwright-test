import {test, expect} from '@playwright/test'

test('filtering operation', async ({page})=>{
    await page.goto('https://demowebshop.tricentis.com/');
    await page.getByRole('link', {name: 'Computer'}).first().click();
    await page.getByRole('link',{name: 'Desktops'}).nth(0).click();
    await page.waitForTimeout(2000);
    await page.locator('.product-item').filter({hasText: 'expensive'}).getByRole('button',{name:'Add to cart'}).click();
    await page.waitForTimeout(2000);
});