import {expect} from '@playwright/test';
const{loginAtCheckout} = require ('../utils/loginHelper')
  class cartPage{
    constructor (page){       
                        
                            
        this.page = page;
        this.Cart = page.locator('#lblCartCount'); 
         const row = page.locator('tbody tr').filter({ hasText: 'Excavator' }).first();

        this.pdExcavator = row.locator('td').first();
        this.excavatorQty = row.locator('input[type="number"]').first();
        this.excavatorPrice = row.locator('span[data-test="product-price"]').first();
        this.excavatorTotalPrice = row.locator('td').nth(3);
        this.cartTotal = page.locator('td[data-test="cart-total"]');
        this.proccedButton = page.getByRole('button', { name: 'Proceed to checkout' });
       // this.proccedButton = page.locator('//button[@data-test="proceed-1"]'); 
        this.proccedBtn =page.getByRole('button', { name: 'Proceed to checkout' });
        this.continueasGuest = page.getByRole('tab',{name:'Continue as Guest'}); 
        this.billingAddressheading = page.getByRole('heading',{name:'Billing Address'});
         
       
         this.countryName = page.locator('#country');
        this.postalCode = page.locator('#postal_code');
        this.houseNumber = page.locator('#house_number');
        this.streetName = page.locator('#street');
        this.cityName = page.locator('#city');
        this.stateName = page.locator('#state');
        this.proceedToButn = page.locator('//button[@data-test="proceed-3"]');
        this.paymentMethod = page.locator('//select[@id="payment-method"]')

  
    }
        async goto(){
        await this.page.goto(process.env.BASE_URL);
      }

        async clickCart(){
            await this.Cart.click();
        }

            async verifypdExcavator(){
                await expect(this.pdExcavator).toBeVisible();
                return await this.excavatorQty.textContent();
            }
                
                async verifyexcavatorQty(){
                    await expect(this.excavatorQty).toBeVisible();
                return await this.excavatorQty.textContent();
                }
                    async verifyexcavatorPrice(){
                        await expect(this.excavatorPrice).toBeVisible
                        return await this.excavatorPrice.textContent();
                    }
                        async verifyexcavatorTotalPrice(){
                            await expect(this.excavatorTotalPrice).toBeVisible();
                        }
                            async clickproccedButton(){
                                  
                                  //await this.page.waitForLoadState('networkidle');
                                    //await this.proccedButton.waitFor({ state: 'visible' });
                                    await this.proccedButton.click();
                            }
                                            async verifycontinueasGuest(){
                                                await expect(this.continueasGuest).toBeVisible();
                                            }
                                                async performCheckoutLogin(page,email,password){
                                                    await loginAtCheckout (page,email,password);
                                                }
                                                    async clickproccedBtn (){
                                                        await this.proccedBtn .click();
                                                    }
                                                    
                                                        async fillBillingAddress(data) {
                                                             if (data.countryName) {
                                                                await this.countryName.selectOption({ label: data.countryName });
                                                        }

                                                            await this.postalCode.clear();
                                                            await this.postalCode.fill(data.postalCode, { timeout: 10000 });

                                                            await this.houseNumber.clear();
                                                            await this.houseNumber.fill(data.houseNumber);

                                                            await this.page.waitForTimeout(400);

                                                            await this.streetName.clear();
                                                            await this.streetName.fill(data.streetName);
                                                            
                                                             await this.page.waitForTimeout(400);
                                                            
                                                             await this.cityName.clear();
                                                            await this.cityName.fill(data.cityName);

                                                             await this.page.waitForTimeout(500);

                                                            await this.stateName.clear();
                                                            await this.stateName.fill(data.stateName);
                                                            }
                                                                                async fillBillingAddressAndProceed(data) {
                                                                                    await this.fillBillingAddress(data);
                                                                                    await this.proceedToButn.click();
                                                                                }
                                                                                        async fillpaymentMethod(){
                                                                                            await this.paymentMethod.selectOption({index:1})
                                                                                        } 
                                                                        }
module.exports = {cartPage};
