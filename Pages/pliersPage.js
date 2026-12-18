const {expect} = require ('@playwright/test');
export class pliersPage{
     constructor(page){

    this.page = page;
    this.serchInput = page.locator('input[placeholder*="Search"]');
    this.serchButton = page.locator('button[type="submit"]');
    this.pliers = page.locator('//a[2]//div[2]')
    this.specificationTable = page.locator('.table.table-striped.specs-table');
    this.productPrice = page.locator('span[aria-label="unit-price"]');
    this.favouritesButton = page.locator('#btn-add-to-favorites');
    this.productTitle = page.locator('h1[data-test="product-name"]');
    this.homePageLink = page.locator('.nav-link.active');
}

    async goto(){
        await this.page.goto(process.env.BASE_URL);
    }
        async findserchInput(text){
            await this.serchInput.fill(text);
        }
            async clickserchButton (){
                await this.serchButton.click();
            }
                async selectpliers(){
                    await this.pliers.click();
                }
                    async verifyspecificationTable(){
                        await expect(this.specificationTable).toBeVisible();
                    }
                        async verfyproductPrice(){
                            await expect(this.productPrice).toBeVisible();
                        }
                            async clickfavouritesButton(){
                                await this.favouritesButton.click();
                            }

                                async verifyproductTitle(){
                                    await expect(this.productTitle).toBeVisible();
                                    return await this.productTitle.textContent();
                                }

                                    async clickhomePageLink(){
                                        await this.homePageLink.click();
                                    }









}