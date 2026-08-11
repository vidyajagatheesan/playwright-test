// import {test, expect} from '@playwright/test'

// test('Handling windows', async ({browser})=>{

//     let context=await browser.newContext;
//     let page=await context.newPage();

//     await page.goto('https://demo.automationtesting.in/windows.html');
//     await page.getByRole('link',{name: 'Open New Separate Windows'}).click();
//     await page.getByRole('button', {name: 'click'}).click();
//     const [newpage] = await Promise.all([
//         context.waitForEvent('page'),
//     ]);

//     const newPageTitle: string = await newPage.title();
//     await newPage.getByRole('link',{name :'Downloads'}).click();
//     await page.bringToFront();
//     await page.getByRole('link',{name: 'Open Separate MUltiple Windows'}).click();
//     await newPage.close();

//     await page.pause();
// })