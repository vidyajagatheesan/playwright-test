import {test} from '@playwright/test'

test('testing dropdown', async ({page})=>{
    await page.goto('https://demowebshop.tricentis.com/');

    await page.hover('text=Computers');
    await page.click('text = Notebooks');

    await page.waitForTimeout(2000);

    // await page.locator('select#products-orderby').selectOption('Price: High to Low');

    await page.locator('select#Products-orderby').selectOption('https://demowebshop.tricentis.com/notebooks?orderby=15');
    await page.waitForTimeout(2000);
})