import { BaseClass } from "../POMRepositories/BaseClass";

class LoginPagePOM  extends BaseClass{

    email:any;
    passwordInput:any
    loginButton:any;

    constructor(page:any){
        super(page);
        this.email = page.locator('#Email');
        this.passwordInput = page.locator('#Password');
        this.loginButton = page.getByRole('button', { name: 'Log in' });
    }

    async enterEmail(email:string){
        await this.email.fill(email);
    }

    async enterPassword(password:string){
        await this.passwordInput.fill(password);
    }

    async clickLoginButton(){
        await this.loginButton.click();
    }
}

export {LoginPagePOM}