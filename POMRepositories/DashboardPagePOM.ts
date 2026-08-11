import {BaseClass} from "../POMRepositories/BaseClass";


class DashboardPagePOM extends BaseClass{
    loginLink:any;
    
    constructor(page:any){
        super(page);
        this.loginLink = page.getByRole('link', { name: 'Log in' });
    }

    async clickLoginLink(){
        await this.loginLink.click();
    }

}
export {DashboardPagePOM}