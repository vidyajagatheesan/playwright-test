import {test} from '@playwright/test';

test(' first website launch',async ({browser})=>{

    //launch the browser
    let context = await browser.newContext();
    //create a new page
    let page = await context.newPage();
    //navigate to the website
   await page.goto('https://playwright.dev')
})