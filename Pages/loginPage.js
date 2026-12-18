const {expect} = require('@playwright/test');

 class loginPage{
    constructor(page){

        this.page = page;
        this.loginText = page.getByText('Login');
        this.loginEmailId = page.locator('//input[@id="email"]');
        this.loginPassword = page.locator('#password');
        this.loginButton=page.getByRole('button',{name:/login/i});
        this.homeLink = page.locator('.nav-link.active')
        
    }

        async fillLogin(mailId,Password){
            await this.loginEmailId.fill(mailId);
            await this.loginPassword.fill(Password);
        }

            async submitButton(){
             await this.loginButton.click();
        }
                async verifyAccountUrl(){
                await expect(this.page).toHaveURL(/\/admin\/dashboard/i);
                
            }
                    async clickhomeLink(){
                        await this.homeLink.click();
                    }

}
module.exports ={loginPage};