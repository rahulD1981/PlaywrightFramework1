import { test, expect } from "@playwright/test";

import { TestConfig } from '../../TestConfig';
import { POManager } from "../../pages/POManager";

const rawData = JSON.parse(JSON.stringify(require("../../TestData/LoginPageTestData.json")));
const dataSet = Array.isArray(rawData) ? rawData : [rawData]; //convreted data set to array if not an array



let pOManager: POManager;

test.beforeEach(async ({ page }) => {
  pOManager = new POManager(page);

  await page.goto('/');
});

test('User can log in with an existing account @smoke', async () => {
  const username = process.env.USER_NAME;
  const password = process.env.PASSWORD;

  if (!username || !password) {
    throw new Error('USER_NAME and PASSWORD must be set in the selected environment file.');
  }

  await pOManager.loginPage.login(username, password);
});

for (const data of dataSet) {
  test(`Data Driven For Off ${data.productname} @regression`, async ({ page }) => {
  

    await pOManager.loginPage.navigateToLogin();
    await pOManager.loginPage.login(data.username, data.password);
    await page.waitForTimeout(2000);

    await pOManager.homePage.addProductToCart(data.productname);
    console.log(data.productname);
    await page.waitForTimeout(1000);

    await pOManager.homePage.navigateToCart();
    await page.waitForTimeout(1000);

    await pOManager.cartPage.waitForCartToLoad();
    const isProductInCart = await pOManager.cartPage.isProductInCart(data.productname);
    console.log(data.productname);
    expect(isProductInCart).toBe(true);
  });
}
