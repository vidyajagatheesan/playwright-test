
import {Given, When, Then} from '@cucumber/cucumber';
import {Browser, Page, chromium, expect} from '@playwright/test'

let browser: Browser;
let page: Page;
Given('the user is on the login pages', async function () {
    browser = await chromium.launch({headless: false});
       const context= await browser.newContext();
       page = await context.newPage();
       await page.goto('https://demowebshop.tricentis.com/login')
});

       When('the user enters {string} and {string}', async function (email, password) {
          await page.locator('#Email').fill(email);
          await page.locator('#Password').fill(password);
       });

        When('clicks on the login-buttons', async function () {
             await page.locator('input[value ="Log in"]').click();

         });

Then('an error message should be displayed', async function () {
  const errorMessage: string = await page.locator('.validation-summary-errors').textContent() ?? '';
    expect(errorMessage).toBe('Login wasunsuccessful. Please correct the errors and try again.');
   await browser.close();
});