const{test,expect} = require('../fixtures');
const { RegPage } = require('../Pages/RegPage');

test('navigate to Register page via Sign in',async ({registrationPage,page})=>{
    const regPage =new RegPage(page);
    await regPage.goto();
    await regPage.selectsigninLink();
    await regPage.selectregisterLink();
    await expect(page).toHaveURL(/.*register/);



    //custRegistrationPage//
   // await registrationPage.fillName('Anjana','Krishnan');
    //await registrationPage.filldateofBirth('1995-05-10');
    //await registrationPage.fillcountryName('India');
    //await registrationPage.fillpostalCode('682016');
    //await registrationPage.fillhouseNumber('12A');
    //await registrationPage.fillstreetName('MG Road')
    //await registrationPage.fillcityName('Kochi');
    //await registrationPage.fillstateName('Kerala');
    //await registrationPage.fillphoneNumber('9874563201');
    //await registrationPage.fillemailId ('anjana1997@gmail.com','anju@1997');
    //await registrationPage.clickregisterButton();
    //await registrationPage.verifyloginText();





})

