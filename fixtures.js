const base = require('@playwright/test');
const { custRegistrationPage } = require('./Pages/custRegistrationPage');
const { takeScreenshot } = require('./utils/screenshotHelper');
const categoriesPage = require('./Pages/categoriesPage');
const cartPage = require('./Pages/cartPage');

const test = base.test.extend({
  registrationPage: async ({ page }, use) => {
    const regPage = new custRegistrationPage(page);
    await use(regPage);
  },

  catPage: async ({ page }, use) => {
    const pageObj = new categoriesPage(page);
    await use(pageObj);
  },

  cartPage: async ({ page }, use) => {
    const pageObj = new cartPage(page);
    await use(pageObj);
  },

  AutoScreenshotOnFailure: [async ({ page }, use, testInfo) => {
    await use();
    if (testInfo.status !== testInfo.expectedStatus) {
      const fileName = testInfo.title.replace(/\s+/g, '_') + '-failed';
      await takeScreenshot(page, fileName);
    }
  }, { auto: true }],
});

const expect = base.expect;


module.exports = { test, expect };

