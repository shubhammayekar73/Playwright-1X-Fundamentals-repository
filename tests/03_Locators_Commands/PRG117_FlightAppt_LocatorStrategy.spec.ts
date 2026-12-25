import {test,expect,Page} from "@playwright/test";

async function reUse(page:Page){        // created a async fn and wrote the code which will be called in each test
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
    await page.waitForTimeout(500);
}

test("TC1:Verify URL navigation & title are working", async({page})=>{
    await reUse(page);
    await expect(page).toHaveTitle("CURA Healthcare Service");
});

test("TC2:Verify the login functionality is working & navigated to next page", async({page})=>{
    await reUse(page);

    let appBtn = page.locator("#btn-make-appointment"); // default locator ID used with # in prefix. storing it in a variable to reuse, await not written since page.locator() return type is locator and not promise
    await appBtn.click();
    let uname = page.locator("input#txt-username"); // used default custom locator CSS which is "tag#value" 
    await uname.fill("John Doe");

    let password = page.locator("//input[@id='txt-password']") // used default custom locator XPATH which is "//tag[@attribut='value'] 
    await password.fill("ThisIsNotAPassword");

    let loginBtn = page.locator("//button[@id='btn-login']"); // xpath
    await loginBtn.click();

});


test("TC3:Verify the Book Appointment page is not working after entering invalid credentials ", async({page})=>{
    await reUse(page);

    let appBtn = page.locator("#btn-make-appointment"); // default locator ID used with # in prefix. storing it in a variable to reuse, await not written since page.locator() return type is locator and not promise
    await appBtn.click();
    let uname = page.locator("input[id='txt-username']"); // used   custom locator CSS selector, another way of css selector is writing this way "tag#value". we can convert the css locator into xpath by adding // and @
    await uname.fill("John Doe");

    let password = page.locator("//input[@id='txt-password']") // used   custom locator XPATH which is "//tag[@attribut='value'] 
    await password.fill("ThisIsNotAPassword");

    let loginBtn = page.locator("//button[@id='btn-login']"); // xpath
    await loginBtn.click();
    
    let bookAppt = page.locator("//button[contains(@id,'btn-book-appointment')]");
    await bookAppt.click();
    

})

// below xpath fns and default locators are rarely used since in framework we use playwright locators like getbyrole etc
test("TC4:Verify other XPATH functions starts-with, ends-with, contains & text()", async({page})=>{
    await reUse(page);

    // starts-with() : returns elements whose attribute value STARTS with the specified string
    let makeApptBtn = page.locator("//a[starts-with(@id,'btn-')]"); // id "btn-make-appointment" starts with "btn-"
    await expect(makeApptBtn).toHaveText("Make Appointment");
    await makeApptBtn.click();

    // text() : returns elements whose INNER TEXT is an EXACT match
    let loginHeading = page.locator("//h2[text()='Login']"); // h2 whose text is exactly "Login"
    await expect(loginHeading).toBeVisible();

    let labelUser = page.locator("//label[text()='Username']"); // label whose text is exactly "Username"
    await expect(labelUser).toBeVisible();

    // contains() : returns elements whose attribute/text CONTAINS the substring anywhere
    let uname = page.locator("//input[contains(@placeholder,'User') and not(@readonly)]"); // placeholder "Username" contains "User", excluding the readonly demo field
    await uname.fill("John Doe");

    let pass = page.locator("//input[contains(@placeholder,'Pass') and not(@readonly)]"); // placeholder "Password" contains "Pass", excluding the readonly demo field
    await pass.fill("ThisIsNotAPassword");

    // ends-with() is an XPATH 2.0 function but browsers only support XPATH 1.0,
    // so it throws "SyntaxError: not a valid XPath expression".
    // Workaround in XPATH 1.0 using substring() + string-length():
    // substring(@id, string-length(@id) - string-length('login') + 1) = 'login'
    // means: take the last N characters of @id (N = length of "login") and compare
    let loginBtn = page.locator("//button[substring(@id, string-length(@id) - string-length('login') + 1) = 'login']"); // id "btn-login" ends with "login"
    await expect(loginBtn).toHaveText("Login");
    await loginBtn.click();

    // contains() on text to verify we landed on the appointment page
    let apptHeading = page.locator("//h2[contains(text(),'Make Appointment')]");
    await expect(apptHeading).toBeVisible();
})
