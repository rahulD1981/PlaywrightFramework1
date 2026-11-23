
import { test, expect } from "@playwright/test";
const {customTest}  =  require('../Utils/testBase')

import { TestConfig } from "../../TestConfig";
import { POManager } from "../../pages/POManager";

// Convert JSON file into JavaScript object
const dataset = require("../TestData/TCtestdata1.json");

let pOManager: POManager;

test.beforeEach(async ({ page }) => {
  pOManager = new POManager(page);

  const config = new TestConfig();
  await page.goto(config.appUrl);
});

customTest('Data Driven Test 1', async ({page, testDataForOrder }: { page: import("@playwright/test").Page; testDataForOrder: { username: string; password: string; productname: string } }) => {

    console.log(testDataForOrder.username, testDataForOrder.password);

    await pOManager.loginPage.navigateToLogin();

    await pOManager.loginPage.login(testDataForOrder.username, testDataForOrder.password);

    await page.waitForTimeout(2000);

    await pOManager.homePage.addProductToCart(testDataForOrder.productname);

    console.log(testDataForOrder.productname);

    await page.waitForTimeout(1000);

    await pOManager.homePage.navigateToCart();

    await page.waitForTimeout(1000);

    await pOManager.cartPage.waitForCartToLoad();

    const isProductInCart = await pOManager.cartPage.isProductInCart(testDataForOrder.productname);

    console.log(testDataForOrder.productname);

    expect(isProductInCart).toBe(true);

});