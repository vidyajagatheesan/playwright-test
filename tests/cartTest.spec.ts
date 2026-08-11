import { test } from '@playwright/test';
import assert from 'node:assert';

test('testing dropdown', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/login');
  await page.locator('#Email').fill('dcf12398876@gmail.com');
  await page.locator('#Password').fill('Test123');
  await page.locator('input[value="Log in"]').click();
  await page.waitForTimeout(3000);
  await page.hover('text=Computers');
  await page.click('text=Notebooks');
  await page.waitForTimeout(3000);
  const product = page.locator('.product-item').first();
  const productName = (await product.locator('h2.product-title a').innerText()).trim();
  console.log(productName)
  
  await product.locator('input[value="Add to cart"]').click();
  await page.waitForSelector('#bar-notification.success');

  await page.click('a[href="/cart"]');
  await page.waitForTimeout(3000);
  const cartName = (await page.locator('.product-name').first().innerText()).trim();
  console.log(cartName)
  assert.strictEqual(cartName, productName,' Expected cart name "${cartName}" to match product name "${productName}"');
});