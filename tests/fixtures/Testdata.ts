import { test as base } from '@playwright/test';

type TestData = {
	baseurl: string;
	username: string;
	password: string;
	errorMessage: string;
};

export const test = base.extend<{ testData: TestData }>({
	testData: async ({}, use) => {
		await use({
			baseurl: 'https://practicetestautomation.com/',
			username: 'incorrectUser',
			password: 'Password123',
			errorMessage: 'Your username is invalid!',
		});
	},
});

export { expect } from '@playwright/test';
