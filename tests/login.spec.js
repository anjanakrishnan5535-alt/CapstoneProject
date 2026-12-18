const{test} = require('../fixtures');
const{loginUser} = require('../utils/loginHelper'); 
const{loginPage} = require('../Pages/loginPage');

test('User can login using Credentials',async({page})=>{
    await loginUser(page,'admin@practicesoftwaretesting.com','welcome01');
    const homeNav = new loginPage(page);
    await homeNav.clickhomeLink();

});