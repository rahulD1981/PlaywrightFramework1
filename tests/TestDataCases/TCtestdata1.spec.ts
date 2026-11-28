
import { test, expect } from "@playwright/test";

import { TestConfig } from "../../TestConfig";
import { POManager } from "../../pages/POManager";

// Convert JSON file into JavaScript object
const dataset = require("../../TestData/TCtestdata1.json");

let pOManager: POManager;

test.beforeEach(async ({ page }) => {
  pOManager = new POManager(page);

  const config = new TestConfig();
  await page.goto(config.appUrl);
});

for (const data of dataset) {

  test(`Data Driven Test 1 ${data.productname} @smoke`, async ({ page }) => {

    console.log(data.username, data.password);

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
