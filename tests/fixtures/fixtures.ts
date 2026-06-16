import { test as base } from '@playwright/test';

type TestData = {
    url: string;
    username: string;
    password: string;
    errorMessage: string;
};

export const test = base.extend<{    testData: TestData; }>({

    testData: async ({}, use) => {

        await use({
            url: 'https://practicetestautomation.com/practice-test-login/',
            username: 'incorrectUser',
            password: 'Password123',
            errorMessage: 'Your username is invalid!'
        });

    }

});

export { expect } from '@playwright/test';