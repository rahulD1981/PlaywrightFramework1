import { test,expect } from "@playwright/test";
import { asyncWrapProviders } from "node:async_hooks";
import path from "node:path";

import { TestConfig } from "../../TestConfig";


test.beforeEach(async ({ page }) => {
      const config = new TestConfig();
      await page.goto(config.appUrl);
  const loginCookies = await page.context().cookies();

  process.env.LOGIN_COKKIES = JSON.stringify(loginCookies);
});

test('global variable @regression', async () => {
  console.log(`>> Login Cookies: ${process.env.LOGIN_COKKIES}`);
});