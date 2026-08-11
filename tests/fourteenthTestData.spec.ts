import {test,expect} from '@playwright/test'
import loginData from '../TestData/loginData.json';

for (const data of loginData) {

    test(`Login with ${data.email}`, async ({ page }) => {

        await page.goto('https://demowebshop.tricentis.com/');

        await page.getByRole('link', { name: 'Log in' }).click();

        await page.locator('#Email').fill(data.email);

        await page.locator('#Password').fill(data.password);

        await page.getByRole('button', { name: 'Log in' }).click();

        await expect(
            page.getByRole('link', { name: data.email })
        ).toBeVisible();
    });

}