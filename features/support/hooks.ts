import { BeforeAll, Before, After, AfterAll } from '@cucumber/cucumber';
import { chromium, Browser, BrowserContext, Page } from '@playwright/test';

export let browser: Browser;
export let context: BrowserContext;
export let page: Page;


BeforeAll(async function () {
    console.log("BeforeAll: Launching browser...");
    browser = await chromium.launch({ headless: false });
});


Before(async function () {
    console.log("Before: Creating new context and page...");
    context = await browser.newContext();
    page = await context.newPage();
    await page.goto("https://demowebshop.tricentis.com/login");
});

After(async function () {
    console.log("After: Closing context...");
    await context.close();
});


AfterAll(async function () {
    console.log("AfterAll: Closing browser...");
    await browser.close();
});

