import {test,expect} from '@playwright/test';

export class RegPage{
    constructor(page){

        this.page = page;
        this.signinLink = page.getByRole('link',{name:'sign in'});
        this.registerLink = page.getByRole('link',{name:'Register your account'});
        this.CustregistrationText = page.getByText('Customer registration');
    }

        async goto(){

            await this.page.goto('https://practicesoftwaretesting.com/');
        }
            async selectsigninLink(){
                await this.signinLink.click();
            }
                async selectregisterLink(){
                    await this.registerLink.click();
                }
                    async CustregistrationText(){
                        await expect(this.CustregistrationText).toBeVisible();
                    }



}