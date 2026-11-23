# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TCtestdata1.spec.ts >> Data Driven Test 1 Nexus 6
- Location: tests\TCtestdata1.spec.ts:21:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForTimeout: Target page, context or browser has been closed
```

# Test source

```ts
  1  | 
  2  | import { test, expect } from "@playwright/test";
  3  | 
  4  | import { TestConfig } from "../TestConfig";
  5  | import { POManager } from "../pages/POManager";
  6  | 
  7  | // Convert JSON file into JavaScript object
  8  | const dataset = require("../TestData/TCtestdata1.json");
  9  | 
  10 | let pOManager: POManager;
  11 | 
  12 | test.beforeEach(async ({ page }) => {
  13 |   pOManager = new POManager(page);
  14 | 
  15 |   const config = new TestConfig();
  16 |   await page.goto(config.appUrl);
  17 | });
  18 | 
  19 | for (const data of dataset) {
  20 | 
  21 |   test(`Data Driven Test 1 ${data.productname}`, async ({ page }) => {
  22 | 
  23 |     console.log(data.username, data.password);
  24 | 
  25 |     await pOManager.loginPage.navigateToLogin();
  26 | 
  27 |     await pOManager.loginPage.login(data.username, data.password);
  28 | 
  29 |     await page.waitForTimeout(2000);
  30 | 
  31 |     await pOManager.homePage.addProductToCart(data.productname);
  32 | 
  33 |     console.log(data.productname);
  34 | 
  35 |     await page.waitForTimeout(1000);
  36 | 
  37 |     await pOManager.homePage.navigateToCart();
  38 | 
> 39 |     await page.waitForTimeout(1000);
     |                ^ Error: page.waitForTimeout: Target page, context or browser has been closed
  40 | 
  41 |     await pOManager.cartPage.waitForCartToLoad();
  42 | 
  43 |     const isProductInCart = await pOManager.cartPage.isProductInCart(data.productname);
  44 | 
  45 |     console.log(data.productname);
  46 | 
  47 |     expect(isProductInCart).toBe(true);
  48 | 
  49 |   });
  50 | }
  51 | 
```