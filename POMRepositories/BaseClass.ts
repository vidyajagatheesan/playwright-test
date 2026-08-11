class BaseClass{
    protected page:any;

    constructor(page:any){
        this.page=page;
    }

    async navigateTo(url:string){
        await this.page.goto(url);
    }
}

export {BaseClass}