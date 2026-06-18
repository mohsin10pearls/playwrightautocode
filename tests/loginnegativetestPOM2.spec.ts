import { test, expect } from "./fixtures/negativetestdataPOM2";

test("Test case 3: Negative password test", async ({ loginPage }) => {

    await loginPage.openLoginPage();

    await loginPage.login("student", "incorrectPassword");

    await loginPage.verifyErrorMessageVisible();

    await loginPage.verifyErrorMessageText();
});