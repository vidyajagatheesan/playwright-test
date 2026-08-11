import {test, expect, Locator} from '@playwright/test';
test('working on multiple element', async({page})=>{
    await page.goto('https://demowebshop.tricentis.com/');

    const computerLinks: Locator[] = await page.getByRole('link',{ name:'Computer'}).all();

    console.log('Number of computer linksfound: ${computerLinks.length}');

    const links:Locator = await page.locator('a');
    const linkCount: number= await links.count();
    console.log("Total number of links on the page: ${linkCount}");

    for(let i =0; i<linkCount; i++){
        const linkText: string = await links.nth(i).textContent() ?? '';
        console.log('Link ${i+1}: ${linkText}')
    }


})