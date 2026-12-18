const {test,expect} = require('../fixtures')
const {categoriesPage}=require ('../Pages/categoriesPage');
test('Verify the price asper the required hours of the rental vehicle',async({page})=>{
    
    const CategoriesPage = new categoriesPage(page);
    await CategoriesPage.goto();
    await CategoriesPage.selectcategories();
    await CategoriesPage.clickrentalsOption();
    await CategoriesPage.clickexcavator();
    await CategoriesPage.verifypriceperHour();
    await CategoriesPage.verifyproducttitle();
    await CategoriesPage.setDurationHours(3);
    await CategoriesPage. verifytotalPrice();
    await CategoriesPage.clickaddToCartButton();
    const message = await CategoriesPage.verfysuccessMessage();
    console.log('Success Message:',message);
    await CategoriesPage.clickcartpg();
    await CategoriesPage.verifycartStepIndicators()
    

})

