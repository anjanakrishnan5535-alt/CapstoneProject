const { loginPage: LoginPageClass } = require('../Pages/loginPage');

async function loginUser(page, loginEmailId, loginPassword) {
  const loginPage = new LoginPageClass(page);
  await page.goto('/auth/login');
  await loginPage.fillLogin(loginEmailId, loginPassword);
  await loginPage.submitButton();
  await loginPage.verifyAccountUrl();
}

async function loginAtCheckout(page, loginEmailId, loginPassword) {
  const loginPage = new LoginPageClass(page);
  await loginPage.fillLogin(loginEmailId, loginPassword);
  await loginPage.submitButton();
}

module.exports = { loginUser, loginAtCheckout };