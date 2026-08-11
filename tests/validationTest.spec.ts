import {expect, test} from '@playwright/test'

test('validating the data from the website', async({page})=>{

    await page.goto('https://demowebshop.tricentis.com/login')
    await page.locator('#Email').fill('user@gmail.com')
    await page.locator('#Password').fill('user123')
    await page.locator('input[value="Log in"]').click();
    await page.waitForTimeout(5000);

    const errorMessage: string = await page.locator('.validation-summary-errors').textContent() ?? '';
    console.log(errorMessage);
    expect(errorMessage).toBe('Login wasunsuccessful. Please correct the errors and try again.');

});
// test.only('validating the data from the websites', async ({page})=>{
//     await page.goto('https://demowebshop.tricentis.com/login')
//     expect(page).toHaveTitle('Demo web shop. Login');
//     expect(page).toHaveURL('https://demowebshop.tricentis.com/login')
//     expect(page.getByRole('link',{name: 'Log in'})).toBeEnabled();
//      await page.locator('#Email').fill('user@gmail.com')
//     await page.locator('#Password').fill('user123')
//     await page.locator('input[value="Log in"]').click();
//     await page.waitForTimeout(5000);

//     const errorMessage: string = await page.locator('.validation-summary-errors').textContent() ?? '';
//     console.log(errorMessage);
//     expect(errorMessage).toContain('Login was unsuccessful')

// })