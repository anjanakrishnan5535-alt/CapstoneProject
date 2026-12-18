const {expect} = require ('@playwright/test');
export class homePage{
    constructor(page){

    this.page = page;
    this.loginLink = page.getByRole('link',{name:'Sign in'});
    this.sortDropdown = page.locator('.form-select')
    this.toolCabinet = page.locator('img[alt="Tool Cabinet"]');
    this.specifications = page.locator('.table.table-striped.specs-table');
    this.increaseQtyBtn = page.locator('.svg-inline--fa.fa-plus.fa-undefined.fa-pull-undefined');
    this.quantityInput = page.locator('#quantity-input');
    this.relatedProduct = page.locator('.card-body');
    this.addToCartButton = page.locator('#btn-add-to-cart');
    this.successMessage = page.getByRole('alert');
    this.productTitle = page.locator('//h1[@data-test="product-name"]');
    this.homePageLink = page.locator('.nav-link.active');
    this.toolshopText = page.getByText('Toolshop');
    
    }
       async goto(){
        await this.page.goto(process.env.BASE_URL);
      }
        async selectsortDropdown(){
            await this.sortDropdown.selectOption({label:'Price (High - Low)'});
        }
          async selecttoolCabinet(){
            await this.toolCabinet.click();
          }
            async verifyspecifications(){
              await expect(this.specifications).toBeVisible();
            }
              async selectincreaseQtyBtn(){
                await this.increaseQtyBtn.click();
              }
                async verifyquantityInputIsTwo(){
                  await expect(this.quantityInput).toHaveValue('2');
                  return await this.quantityInput.inputValue();
                }
                  async verifyrelatedProduct(){
                    await expect(this.relatedProduct).toBeVisible();
                  }
                    async clickaddToCartButton(){
                      await this.addToCartButton.click();
                    }
                        async verfysuccessMessage(){
                          await expect (this.successMessage).toBeVisible();
                          return await this.successMessage.textContent();
                        }

                        async verifyproductTitle(){
                                await expect(this.productTitle).toBeVisible();
                                return await  this.productTitle.textContent();
                        }

                          async clickhomePageLink(){
                            await this.homePageLink.click();

                          }
                            async verifytoolshopText(){
                              await expect(this.toolshopText).toBeVisible();
                            }
                             


}