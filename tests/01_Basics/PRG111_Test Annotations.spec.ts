// We don't have any test engine, Playwright. 

import {test,expect} from "@playwright/test";   // test & expect are interfaces present in @playwright/test

// basic test
test("Verify the VWO website title", async({page})=>{
    await page.goto("https://app.vwo.com/#/login");
    await expect(page).toHaveTitle("Login - Wingify");
    await page.waitForTimeout(500);

});

// Below annotations are rarely used in playwright
test.skip("skipped test", async({page})=>{
    // this test will be skipped
        await page.goto("https://app.vwo.com/#/login");
    await expect(page).toHaveTitle("Login - Wingify");
    await page.waitForTimeout(500);
});

test.only("only this test executed",async({page})=>{
    //   Only this test case will be executed. 
        await page.goto("https://app.vwo.com/#/login");
    await expect(page).toHaveTitle("Login - Wingify");
    await page.waitForTimeout(500);
})

test.fail("expected/forcing to fail", async({page})=>{
    // Knowingly failing this test case. Expected to fail. 
        await page.goto("https://app.vwo.com/#/login");
    await expect(page).toHaveTitle("Login");
    await page.waitForTimeout(500);
})

test('slow test', async({page})=>{
    // Has extended timeout and is a slow test.
    test.slow();            // slow annotation 
        await page.goto("https://app.vwo.com/#/login");
    await expect(page).toHaveTitle("Login - Wingify");
    await page.waitForTimeout(5000);
})

// conditionally skipping test 
test('conditional test', async({page,browserName})=>{
    test.skip(browserName==='firefox','not supported in firefox');
            await page.goto("https://app.vwo.com/#/login");
    await expect(page).toHaveTitle("Login - Wingify");
    await page.waitForTimeout(500);
})
