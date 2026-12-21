// Program: PRG114 - Browser Context (BCP) Test Options
// What this program is about: demonstrates launching a browser with custom Browser Contexts (BCP).
// A Browser Context is an isolated user profile (like incognito/guest profile in Chrome) with its own cookies, storage, permissions and settings — contexts don't share data with each other. browser.newContext(options) accepts options that control how that isolated session behaves.
// What it does: 1) "context with options" — creates a context with custom viewport (1920x1080), French locale (fr-FR), Paris timezone, Paris geolocation + geolocation permission, opens the VWO login page and closes it. 2) "mobile context" — creates a context emulating an iPhone (375x667 viewport, iPhone user agent, deviceScaleFactor 2, isMobile, hasTouch), opens the VWO login page and closes it. Useful for testing mobile-specific UI behaviour.

import { test, expect } from '@playwright/test';

test('context with options', async ({ browser }) => {
    const context = await browser.newContext({
        viewport: { width: 1920, height: 1080 }, // Page content area size (not the browser window size)
        locale: 'fr-FR', // Sets navigator.language / Accept-Language header to French (France)
        timezoneId: 'Europe/Paris', // Sets the system timezone shown to the page (e.g. for date/time rendering)
        geolocation: { latitude: 48.8566, longitude: 2.3522 }, // Coordinates returned by navigator.geolocation (Paris)
        permissions: ['geolocation'], // Grants the geolocation permission so the page can read the location above
    });
    const page = await context.newPage();
    await page.goto('https://app.vwo.com/#login');
    await context.close(); // Always close the context when done to free cookies/storage/memory

});

test('mobile context', async ({ browser }) => {
    const iPhone = { // Options object describing the iPhone device profile — passed to newContext()
        viewport: { width: 375, height: 667 }, // Small mobile-sized page content area
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X)', // Spoofs the browser user agent string as iPhone Safari
        deviceScaleFactor: 2, // Retina display: 2 physical pixels per CSS pixel
        isMobile: true, // Tells the page it is running on a mobile device (window.innerWidth etc.)
        hasTouch: true, // Enables touch events so touch-based interactions can be tested
    };
    const context = await browser.newContext(iPhone);
    const page = await context.newPage();
    await page.goto("https://app.vwo.com/#login");
    await context.close();
});
