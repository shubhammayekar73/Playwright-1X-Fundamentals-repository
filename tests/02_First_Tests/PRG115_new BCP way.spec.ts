import { test, expect } from "@playwright/test";

test("login test", async ({ page }) => {
    // 'page' is automatically created for you — Playwright already launched a browser, created a context, and opened this page (no manual newContext/newPage needed)

    await page.goto("https://app.vwo.com/login"); // Navigate to the login page
    await page.fill("#username", "admin"); // Type into the username field by ID selector
    await page.fill("#password", "pass123"); // Type into the password field by ID selector
    await page.click("#login-btn"); // Click the login button by ID selector

    await expect(page).toHaveURL("/dashboard"); // Assert the URL ends with /dashboard after login
});

test("another test", async ({ page }) => {
    // This gets a FRESH page in a FRESH context — zero shared state with the test above, each test is completely isolated (cookies/storage are not shared between tests)

    await page.goto("https://app.com/signup"); // Navigate to the signup page
    await expect(page).toHaveTitle("Sign Up"); // Assert the page title is "Sign Up"
});
