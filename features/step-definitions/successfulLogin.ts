
import {Given, When, Then} from '@cucumber/cucumber';
import {Browser, Page, chromium, expect} from '@playwright/test'

let browser: Browser;
let page: Page;

Given('the user is on the login page', async function () {
    browser = await chromium.launch({headless: false});
    const context= await browser.newContext();
    page = await context.newPage();
    await page.goto('https://demowebshop.tricentis.com/login')
  
    });

        When('the user is on the login page', async function () {
            await page.locator('#Email').fill('digitalacademy@gmail.com');
             await page.locator('#Password').fill('digital@123')
  
        });

         When('clicks on the login button', async function () {
            await page.locator('input[value ="Log in"]').click();
 
        });

Then('the user should be redirected to the dashboard page', async function () {
    expect(await page.getByRole('link',{name:'digitalacademy@gmail.com'}).isEnabled()).toBeTruthy();
});

