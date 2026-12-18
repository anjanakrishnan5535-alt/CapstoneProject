const {test,expect} =require ('../fixtures');
const{categoriesPage} =require ('../Pages/categoriesPage');
const AddressData =require('../registrationData.json')
const{cartPage} = require ('../Pages/cartPage');

test('Verify cart product details', async ({ page }) => {
  const CategoriesPage = new categoriesPage(page);
  const Cart = new cartPage(page);

   await Cart.goto();
   await CategoriesPage.selectcategories();
   await CategoriesPage.clickrentalsOption();
   await CategoriesPage.clickexcavator();
   await CategoriesPage.setDurationHours(3);
   await CategoriesPage.clickaddToCartButton();
   await CategoriesPage.clickcartpg();
   await CategoriesPage.verifycartStepIndicators();
  
   const heading = await Cart.verifypdExcavator();
   const qty = await Cart.verifyexcavatorQty();
   const price = await Cart.verifyexcavatorPrice();
   const totalPrice = await Cart.verifyexcavatorTotalPrice();

   console.log('Heading:', heading);
   console.log('Quantity:', qty);
   console.log('Price:', price);
   console.log('Total Price:', totalPrice);
  
  await Cart.clickproccedButton();
  await Cart.verifycontinueasGuest();
  await Cart.performCheckoutLogin(page,'admin@practicesoftwaretesting.com','welcome01');
  await Cart.clickproccedBtn();

  await Cart.fillBillingAddress({
  countryName:'India',
  postalCode:'682016',
  houseNumber:'12A',
  streetName:'MG Road',
  cityName:'Kochi',
  stateName:'Kerala',
  });
  await Cart.fillpaymentMethod();
  
});

