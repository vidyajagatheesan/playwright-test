# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: testSuite.spec.ts >> End to end testing of the website >> performing login operation
- Location: tests\testSuite.spec.ts:13:9

# Error details

```
TypeError: Cannot read properties of undefined (reading 'goto')
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test'
  2  | 
  3  | test.describe.serial('End to end testing of the website', ()=>{
  4  |     
  5  |     
  6  |     let page:any;
  7  |     test.beforeAll('Launching an application', async ({browser})=>{
  8  |         let context = await browser.newContext();
> 9  |         await page.goto('https://demowebshop.tricentis.com/');
     |                    ^ TypeError: Cannot read properties of undefined (reading 'goto')
  10 | 
  11 |     })
  12 | 
  13 |     test('performing login operation', async ()=>{
  14 |         await page.getByRole('link', {name: 'Log in'}).click();
  15 |         await page.locator('#Email').fill('digitalacademy@gmail.com');
  16 |         await page.locator('#Password').fill('digital@123');
  17 |         await page.getByRole('button',{name: 'Log in'}).click();
  18 |         expect(await page.getByRole('link', {name: 'digitalacademy@gmail.com'})).toBeVisible();
  19 | 
  20 |     });
  21 | 
  22 |     test('Performing logout operation', async()=>{
  23 |         await page.getByRole('link',{bame: 'Log out'}).click();
  24 |         expect(await page.getByRole('link',{name: 'Log in'})).toBeVisible();
  25 |         await page.pause();
  26 |     })
  27 | })
```