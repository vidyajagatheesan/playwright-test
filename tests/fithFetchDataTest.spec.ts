import {test} from '@playwright/test'

test('fetching the data from the website', async({page})=>{

    await page.goto('https://demowebshop.tricentis.com/login')
    await page.locator('#Email').fill('user@gmail.com')
    await page.locator('#Password').fill('user123')
    await page.locator('input[value="Log in"]').click();
    await page.waitForTimeout(5000);

    const errorMessage: string = await page.locator('.validation-summary-errors').textContent() ?? '';
    console.log(errorMessage);
});


// test.only('fetching the data from the website',async({page})=>{
//     await page.goto('https://demowebshop.tricentis.com/login');
//     const pageTitle: string = await page.title();
//     console.log(pageTitle);

//     const pageUrl: string = await page.url();
//     console.log(pageUrl)

//     const isLoginDisabled: boolean = await page.getByRole('link', { name: 'Login'}). isDisabled();
//     console.log(isLoginDisabled)
// });