import {test, expect} from '@playwright/test';
import {LoginPagePOM} from '../POMRepositories/LoginPagePOMs';
import {DashboardPagePOM} from '../POMRepositories/DashboardPagePOM';
import {BaseClass} from '../POMRepositories/BaseClass';
import{ComputerPagePOM} from '../POMRepositories/ComputerPagePOM';

test.describe.serial('pom implementation', async ()=> {

    let page:any;
    let loginPage:any;
    let dashboardPage:any;
    let baseClass:any;
    let computerPage: any;

test.beforeAll(async ({ browser }) => {

    const context = await browser.newContext();

    page = await context.newPage();

    loginPage = new LoginPagePOM(page);
    dashboardPage = new DashboardPagePOM(page);
    baseClass = new BaseClass(page);
    computerPage = new ComputerPagePOM(page);

    await baseClass.navigateTo("https://demowebshop.tricentis.com");
});

test('login test', async ()=> {
    await dashboardPage.clickLoginLink();
    await loginPage.enterEmail('digitalacademy@gmail.com');
    await loginPage.enterPassword('digital@123');
    await loginPage.clickLoginButton();
    await computerPage.selectNotebook();
    await computerPage.selectLaptop();
    await computerPage.clickAddToCart();
})

})