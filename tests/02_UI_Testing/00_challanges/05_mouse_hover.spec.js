import {test, expect} from '@playwright/test';

test('Context menu test to handle right click opened menu', async ({ page }) => {
    const url = "https://the-internet.herokuapp.com/hovers";
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.setViewportSize({ width: 1024, height: 768 });
    await expect(page).toHaveTitle(/The Internet/);

    await page.hover('.figure:nth-child(3)'); // Hover over the third figure
    await page.waitForTimeout(2000); // Wait to see the hover effect
    const caption1 = page.locator('.figure:nth-child(3) .figcaption'); // Get the caption for the first figure
    //await page.locator('.figure').nth(0).hover();
    await expect(caption1).toBeVisible();
    console.log("Caption text:", await caption1.textContent());
});