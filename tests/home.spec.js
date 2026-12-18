 
const {test,expect} = require('../fixtures');
const {homePage} = require('../Pages/homePage');
test('ToolCabinet quantity and add to cart flow',async({page})=>{
    test.setTimeout(60000);
    const HomePage = new homePage(page);
    await HomePage.goto();
    await HomePage.selectsortDropdown();
    await HomePage.selecttoolCabinet();
    await HomePage.verifyspecifications();
    await HomePage.selectincreaseQtyBtn();
    await HomePage.verifyquantityInputIsTwo();
    await HomePage.verifyrelatedProduct();
    await HomePage.clickaddToCartButton();
    await HomePage.verfysuccessMessage();
    const message = await HomePage.verfysuccessMessage();
    console.log('Success Message:',message);
    const quantity =await HomePage.verifyquantityInputIsTwo();
    console.log('verifyquantityInputIsTwo:',quantity);
    const title = await HomePage.verifyproductTitle();
    console.log('verifyproductTitle:',title);
    await HomePage.clickhomePageLink();
    await HomePage.verifytoolshopText();
    
});