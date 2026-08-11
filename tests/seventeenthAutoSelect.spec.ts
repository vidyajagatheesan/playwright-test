import {test,expect,Locator} from '@playwright/test'

test('performing auto select',async ({page})=>{
    await page.goto('https://demo.automationtesting.in/Register.html');
    await page.locator("[ng=model='FirstName']").fill('vidya');
    await page.locator("[ng=model='LastName']").fill('Jagatheesan');
    await page.locator("[class='select2-selection select2-selection--single']").scrollIntoViewIfNeeded();
    await page.locator("[class='select2-selection select2-selection--single']").click();

    await page.locator("[class='select2-search__field']").pressSequentially('s');
    await page.waitForTimeout(3000);

    const dropDown:Locator=await page.locator('.select2-results');

    const totalValues:number=await dropDown.locator('li').count();

    console.log('Total values in the dropdown are: '+totalValues);

    // for(let i =0;i<totalValues;i++){
    //     if(await dropDown.locator('li').nth(i).click();
    // }
})