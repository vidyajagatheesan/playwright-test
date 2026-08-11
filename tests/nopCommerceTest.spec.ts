// import {test} from '@playwright/test'

// test('login and search product', async({page})=>{

//     await page.goto('https://admin-demo.nopcommerce.com/login?returnUrl=%2Fadmin%2F');

//     await page.locator('#Email').fill('admin@yourstore.com');
//     await page.locator('#Password').fill('admin');
//     await page.locator('button[type="submit"]').click();

//     await page. waitForTimeout(2000);

//     await page.locator('text=Catalog').click();

//     await page.waitForTimeout(1000);

//     await page.locator('text=Products').click();

//     await page.waitForTimeout(1000)

//     await page.locator('#SearchCategoryId').selectOption({label:'Computers'});

//     await page.locator('#search-Products').click();

//     await page.waitForTimeout(3000)
// })

import {test} from '@playwright/test'

test ('New website test',async ({page})=>{
   
     await page.goto('https://admin-demo.nopcommerce.com/login?returnUrl=%2Fadmin%2F')
     await page.locator('#Email').fill('admin@yourstore.com');
     await page.locator('#Password').fill('admin');
     await page.locator('button[type="submit"]').click();
     await page.waitForTimeout(2000)

       await page.getByRole('link', { name: 'Catalog', exact: true }).click();
       await page.click('text=Products');
       await page.waitForTimeout(2000)
       await page.locator('#SearchProductName').fill('Build your own computer');
      // Open the dropdown
      await page.locator('#select2-SearchCategoryId-container').click();

       // Click the visible option
      await page.getByRole('option', {name: 'Computers >> Desktops'}).click();

        // Check Search subcategories
        await page.locator('#SearchIncludeSubCategories').check();
        
        await page.locator('#search-products').click()
        
        await page.waitForTimeout(3000);
});