import { test, expect } from '@playwright/test';

test('interact with iframe on demo page', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Frames.html');

  
  const frame = page.locator('iframe').first().contentFrame();
  await frame.locator('input[type="text"]').fill('Hello ');
 await page.waitForTimeout(1000);
  
  await page.click('text=Iframe with in an Iframe');
  await page.waitForTimeout(2000)
});