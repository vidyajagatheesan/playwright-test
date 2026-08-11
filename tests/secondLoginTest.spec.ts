import {test} from "@playwright/test"

test('second login test', async ({page})=>{
    await page.goto('https://demowebshop.tricentis.com/login');
    await page.locator('#Email').fill('vidya@gmail.com');
    await page.locator('#Password').fill('vidya123');
    await page.locator('input[value= "Log in"]').click();
    await page.waitForTimeout(3000)
})