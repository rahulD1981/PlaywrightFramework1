import { test as base, expect } from "@playwright/test";

type MyFixtures = {
    testDataForOrder: {
        username: string;
        password: string;
        productname: string;
    };
};

export const customTest = base.extend<MyFixtures>({

    testDataForOrder: async ({}, use) => {

        await use({
            username: "rahuldhoke",
            password: "rahuldhoke",
            productname: "Nexus 6"
        });

    }

});

export { expect };