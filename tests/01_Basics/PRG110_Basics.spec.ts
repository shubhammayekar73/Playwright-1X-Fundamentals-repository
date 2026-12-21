// The file names in Playwright are named as .spec.ts. The reason is that Playwright will be able to identify only this kind of file, which has the file name ending with .spec.ts, and these are nothing but the test files. 

import {test,expect} from '@playwright/test';

test("Verify the title of VWO website", async({page})=>{
    await page.goto("https://app.vwo.com/#/login");
   await expect(page).toHaveTitle("Login - Wingify");

})