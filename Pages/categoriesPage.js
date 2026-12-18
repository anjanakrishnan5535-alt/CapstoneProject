import{expect} from '@playwright/test';

 class categoriesPage{
    constructor(page){
    
    this.page = page;
    this.categoriesdropDown = page.locator('//button[normalize-space()="Categories"]'); 
    this.rentalsOption = page.locator('.dropdown-item[data-test="nav-rentals"]')
    this.excavator = page.locator('img[title="Excavator"]');
    this.productTitle = page.locator('//h1[@data-test="product-name"]');
    this.priceperHour = page.locator('//span[@data-test="unit-price"]');
    this.durationPointer = page.locator('span.ngx-slider-pointer-min[role="slider"]');
    this.totalPrice = page.locator('//small[@class="ms-1"]');
    this.addToCartButton = page.locator('#btn-add-to-cart');
    this.successMessage = page.locator('.toast-message,[role="ststus"]');
    this.cartpg = page.locator('//a[@data-test="nav-cart"]');
    this.cartStepIndicators = page.locator('.steps-4.steps-indicator')
    
    }

    async goto(){
        await this.page.goto(process.env.BASE_URL);
      }

        async selectcategories(){
                await this.categoriesdropDown.click();

            }
           
                async verifyproducttitle(){
                         await expect(this.productTitle).toBeVisible();
                         return await this.productTitle.textContent();

                }
                    async clickrentalsOption(){

                        await this.rentalsOption.click();
                    }
                         async clickexcavator(){
                            
                            await this.excavator.click();
                        }
                            async verifypriceperHour(){
                                await this.priceperHour.waitFor({state:'visible',timeout:10000});
                                await this.priceperHour.click();
                                
                            }

                                async setDurationHours(targetHours = 3){
                                    const slider = this.page.locator('span.ngx-slider-pointer-min[role="slider"]');
                                    await slider.focus();
                                    let currentValue = Number(await slider.getAttribute('aria-valuenow'));
                                    while(currentValue<targetHours){
                                        await this.page.keyboard.press('ArrowRight');
                                        currentValue = Number(await slider.getAttribute('aria-valuenow'));
                                    }
                                        }
                                    
                                        async verifytotalPrice(){
                                            await expect(this.totalPrice).toBeVisible();
                                            return await this.totalPrice.textContent();
                                        }

                                            async clickaddToCartButton(){
                                            await this.addToCartButton.click();
                                            }
                                                async verfysuccessMessage(){
                                                    await expect(this.successMessage).toBeVisible();
                                                     return await this.successMessage.textContent();
                                                }
                                                   async clickcartpg(){
                                                    await this.cartpg.click();
                                                   } 
                                                    async verifycartStepIndicators(){
                                                        await expect(this.cartStepIndicators).toBeVisible();
                                                    }
}
module.exports = {categoriesPage};
                                                



