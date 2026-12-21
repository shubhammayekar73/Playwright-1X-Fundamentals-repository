// BCP is nothing but a browser context page. Browsers like Chrome or Firefox each would have some context. Context is nothing but the user profiles, whatever you will be creating, like user 1, user 2, user 3 profiles, or the guest user. Those are context and the pages. Pages are like inside those particular user profiles: what we have logged in, what data is there. That is pages. This is what the BCP is about, which is a browser context page. 

// The below method is some kind of very rare method used, which is related to manually, but there is a new method. How, with the new method or new way, can we perform this BCP? That will be explained in the next program. This is the method where we can manually control by  , injecting the browser as a fixture. 

import {test,expect} from "@playwright/test";
test("multiuser BCP testing", async ({browser})=>{      //{browser} is shortcut way of writing     let browser = await chromium.launch({headless:false}) , we injected it as fixture in anonymous function 
     //Admin user
    let adminContext = await browser.newContext();
    let adminPage = await adminContext.newPage();
    //ReadOnly user
    let readuserContext = await browser.newContext();
    let readuserPage = await readuserContext.newPage();

   await adminPage.goto("https://app.vwo.com/#/login"); // This particular method won't be colliding with each other. Two separate browser windows will be opened for Chromium or any browser, and in that browser, separate windows will be opened. In one window, there will be an app.www URL, and in another, a different URL. 
    console.log("Admin user URL : ", adminPage.url());
    await readuserPage.goto("https://app.thetestingacademy.com/playwright/ttacart/")
    console.log("ReadUser URL : ", readuserPage.url());

    adminContext.close();
    readuserContext.close();
 
})

/*  This particular code below won't be executed, and this doesn't consist of any test anonymous function, right? That's why no test will be executed, and no test will be found when we give the command as `npx playwright test PRG13`.
For that, if we want to execute this, then we have to mention all of the body, which you mentioned in the multi-user test function, inside whatever the body is written (like `let browser` starting and then `browser.close`). That particular whole code would be written in the anonymous function, and then we can execute it.
Also, the import file should be edited, like from `import chromium from playwright` to directly import `test from @playwright/test`. 

import {chromium} from "playwright"; // The Chromium interface is basically present in the Playwright module and not Playwright test. 

async function multiUserTest(){
    let browser = await chromium.launch({headless:false});
    //Admin user
    let adminContext = await browser.newContext();
    let adminPage = await adminContext.newPage();
   await adminPage.goto("https://app.vwo.com/#/login");
    console.log("Admin user on login page");


    //ReadOnly user
    let readuserContext = await browser.newContext();
    let readuserPage = await readuserContext.newPage();
    await readuserPage.goto("https://app.vwo.com/#/login")
    console.log("ReadOnly user on login page");

    adminContext.close();
    readuserContext.close();
    browser.close();
}

multiUserTest(); */ 