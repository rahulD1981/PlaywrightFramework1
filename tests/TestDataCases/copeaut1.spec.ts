import TestData from "../../TestData/testdata";

import { test, expect } from "@playwright/test";

const makeAppTestData  =  TestData.makeAppoitmentTestData();


for (const [index, appTestData] of makeAppTestData.entries())
    {

test(`Data Driven Cope 1 - case ${index + 1} @smoke`, async ({}) => {
for (const [index, appTestData] of makeAppTestData.entries())
        console.log(appTestData.facility)
        console.log(appTestData.testId)
        console.log(appTestData.vistDt)
  })


}

for (const [index, app1] of makeAppTestData.entries()) {

    test(`Data1 - case ${index + 1} @regression`, async ({}) => {

        console.log(app1.facility);
        console.log(app1.testId);
        console.log(app1.vistDt);

    });

}