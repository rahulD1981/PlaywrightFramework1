import { test, expect } from "@playwright/test";

import { TestConfig } from '../../TestConfig';
import { POManager } from "../../pages/POManager";

//converting json file to java script object
const dataset  =  JSON.parse(JSON.stringify(require("../../TestData/TCtestdata.json")))

//const rawData = JSON.parse(JSON.stringify(require("../TestData/tdone.json")))
//const dataset = Array.isArray(rawData) ? rawData : [rawData]; //convreted data set to array if not an array

let pOManager: POManager;

test.beforeEach(async ({ page }) => {
  pOManager = new POManager(page);

  const config = new TestConfig();
  await page.goto(config.appUrl);
});

  test('Data Driven Test 1 @sanity', async ({ page }) => {
  console.log(dataset.username, dataset.password)
  


   await pOManager.loginPage.navigateToLogin();
    await pOManager.loginPage.login(dataset.username, dataset.password);
    await page.waitForTimeout(2000);

    await pOManager.homePage.addProductToCart(dataset.productname);
    console.log(dataset.productname);
    await page.waitForTimeout(1000);

    await pOManager.homePage.navigateToCart();
    await page.waitForTimeout(1000);

    await pOManager.cartPage.waitForCartToLoad();
    const isProductInCart = await pOManager.cartPage.isProductInCart(dataset.productname);
    console.log(dataset.productname);
    expect(isProductInCart).toBe(true);
  });
