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

    await pOManager.loginPage.navigateToLogin();
    await pOManager.loginPage.login(username!, password!);
    

});

