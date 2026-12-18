const {expect} = require ('@playwright/test');

export class custRegistrationPage{
    constructor (page){
        this.page = page;
        this.firstName = page.locator('#first_name');
        this.lastName = page.locator('#last_name');
        this.dateofBirth = page.locator('#dob');
        this.countryName = page.locator('#country');
        this.postalCode = page.locator('#postal_code');
        this.houseNumber = page.locator('#house_number');
        this.streetName = page.locator('#street');
        this.cityName = page.locator('#city');
        this.stateName = page.locator('#state');
        this.phoneNumber = page.locator('#phone');
        this.emailId = page.locator('#email');
        this.password = page.locator('#password');
        this.registerButton = page.locator('.btnSubmit.mb-3');
        this.loginText = page.getByRole('heading',{name:/login/i});
    }
        async goto(){
        await this.page.goto(process.env.BASE_URL);
        }
               async fillName(firstName,lastName){
                    await this.firstName.fill(firstName);
                    await this.lastName.fill(lastName);
                }
                    async filldateofBirth(dateofBirth){
                        await this.dateofBirth.fill(dateofBirth);
                    } 
                        async fillcountryName(countryName){
                            await this.countryName.selectOption({label:countryName});
                        }   
                            async fillpostalCode(postalCode){ 
                                await this.postalCode.fill(postalCode);
                
                            }
                                async fillhouseNumber(houseNumber){
                                    await this.houseNumber.fill(houseNumber);
                                }
                                    async fillstreetName(streetName){
                                        await this.streetName.fill(streetName);
                                    }

                                        async fillcityName(cityName){
                                            await this.cityName.fill(cityName);
                                        }

                                            async fillstateName(stateName){
                                                await this.stateName.fill(stateName);
                                            }

                                                async fillphoneNumber(phoneNumber ){
                                                    await this.phoneNumber.fill(phoneNumber);
                                                }

                                                    async fillemailId(emailId,password){
                                                        await this.emailId.fill(emailId);
                                                        await this.password.fill(password);
                                                    }

                                                        async clickregisterButton(){
                                                            await this.registerButton.click();
                                                        }
                                                            async verifyloginText(){
                                                                await expect(this.loginText).toBeVisible();
                                                            }













}