// we have default locators and playwright locators. playwright locators are fast so they are preferred to use. Below are examples of default locators

import {test,expect} from '@playwright/test';

test("TC1 : Verify whether login is not working after entering invalid credentials ", async({page})=>{

    await page.goto("https://app.vwo.com/#/login");
    await page.waitForTimeout(4000);
    await expect(page).toHaveTitle("Login - Wingify");

    let logoVar = page.locator("#vow-login-logo");
    let emailVar = page.locator("#login-username");
    let passVar = page.locator("#login-password");
    let loginBtn = page.locator("#js-login-btn");

    await emailVar.fill("#gdhj@jjf.com");
    await passVar.fill("#test@1234567");
    await loginBtn.click();
    console.log("All actions perfomed! ✅");
    
    let errMessage = page.locator("#js-notification-box-msg");
    await expect(errMessage).toContainText("Your email, password, IP address or location did not match")
    
});

/* 
Preference rule : 
1. playwright locator - getbyrole, getbyX
2. page.locator() // id , name, 
3. css selector
4. xpath

*/