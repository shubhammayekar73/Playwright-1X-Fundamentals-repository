/* Created "H:\Playwright Programs 1X\tests\Template.spec.ts" file in test folder, this file stores this repetitive code which could be reused again and again :

import {test,expect} from '@playwright/test';
test("Verify the First TC",async({page})=>{
    // body
}); 

// in other programs, will be using a shortcut way to mention this template file name directly

*/


import {test,expect} from "@playwright/test";
test("Verify the title & logo", async({page})=>{
    await page.goto("https://app.vwo.com/#/login");
    await expect(page).toHaveTitle("Login - Wingify");
    //Locator doesn't return a promise, so that's why we haven't mentioned the word `await` here in this particular line. Locator returns locator only, so that's why we have provided the XPath, that is, the ID locator, inside this string. In the next line, we have provided the `await expect.visible` to check whether the logo is visible or not. 
    const logoVar = page.locator("#vow-login-logo"); // In CSS, an ID selector requires the # prefix — Playwright's page.locator() takes a CSS selector, not a raw ID 
    await expect(logoVar).toBeVisible();

});
