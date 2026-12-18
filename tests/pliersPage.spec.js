const {test,expect} = require ('../fixtures');

const {pliersPage} = require ('../Pages/pliersPage')


test('verify the Quantity and add to favourites',async({page})=>{
    const PliersPage = new pliersPage(page);
    await PliersPage.goto();
    await PliersPage.findserchInput('pliers');
    await PliersPage.clickserchButton();
    await PliersPage.selectpliers();
    await PliersPage.verifyspecificationTable();
    await PliersPage.verfyproductPrice();
    await PliersPage.clickfavouritesButton();
    await PliersPage.verifyproductTitle();
    const title = await PliersPage.verifyproductTitle();
    console.log('verifyproductTitle:',title);
    await PliersPage.clickhomePageLink();




})
