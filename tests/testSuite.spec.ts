import {test, expect} from '@playwright/test'

test.describe.serial('End to end testing of the website', ()=>{
    
    
    let page:any;
    test.beforeAll('Launching an application', async ({browser})=>{
        let context = await browser.newContext();
        await page.goto('https://demowebshop.tricentis.com/');

    })

    test('performing login operation', async ()=>{
        await page.getByRole('link', {name: 'Log in'}).click();
        await page.locator('#Email').fill('digitalacademy@gmail.com');
        await page.locator('#Password').fill('digital@123');
        await page.getByRole('button',{name: 'Log in'}).click();
        expect(await page.getByRole('link', {name: 'digitalacademy@gmail.com'})).toBeVisible();

    });

    test('Performing logout operation', async()=>{
        await page.getByRole('link',{bame: 'Log out'}).click();
        expect(await page.getByRole('link',{name: 'Log in'})).toBeVisible();
        await page.pause();
    })
})