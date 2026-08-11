import {expect, test} from '@playwright/test'

test('validating the data from the website', async({page})=>{

    await page.goto('https://demowebshop.tricentis.com/login')
    await page.locator('#Email').fill('digitalacademy@gmail.com')
    await page.locator('#Password').fill('digital123')
    await page.locator('input[value="Log in"]').click();
    await page.waitForTimeout(5000);

  expect(await page.getByRole('link',{name: 'digitalacademy@gmail.com'}).isEnabled()).toBeTruthy()

});