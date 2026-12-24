import { test, expect } from "@playwright/test";

import { TestConfig } from '../TestConfig';
import { POManager } from "../pages/POManager";

//converting json file to java script object
const dataset  =  JSON.parse(JSON.stringify(require("../TestData/TCtestdata.json")))

//const rawData = JSON.parse(JSON.stringify(require("../TestData/tdone.json")))
//const dataset = Array.isArray(rawData) ? rawData : [rawData]; //convreted data set to array if not an array

let pOManager: POManager;

test.beforeEach(async ({ page }) => {
  pOManager = new POManager(page);

  const config = new TestConfig();
  await page.goto(config.appUrl);
});

  test('Data Driven Test 1 @regression', async ({ page }) => {
  const { faker } = await import('@faker-js/faker');
  console.log(dataset.username, dataset.password)
  
console.log(faker.person.fullName)

  });
