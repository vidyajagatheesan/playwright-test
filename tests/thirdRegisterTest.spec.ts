import {test} from '@playwright/test'

test('Register test', async ({page})=>{
    await page.goto('https://demowebshop.tricentis.com/register');

    await page.locator('#gender-female').check();

    await page.locator('#FirstName').fill('Vidya');

    await page.locator('#LastName').fill('J');

    await page.locator('#Email').fill('user@gmail.com');

    await page.locator('#Password').fill('User123');

    await page.locator('#ConfirmPassword').fill('User123');

    await page.locator('input[value= "Register"]').click();

    await page.waitForTimeout(3000)

})