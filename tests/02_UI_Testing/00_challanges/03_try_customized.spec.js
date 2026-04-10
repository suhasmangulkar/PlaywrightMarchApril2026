import {test, expect} from '@playwright/test';

test('Customized element locator test - data-attr', async ({page})=>{
    const url = "https://dd-demo-tau.vercel.app/web_elements.html#25-sortable-table";
    await page.goto(url);
    await page.setViewportSize({ width: 1024, height: 768 });
    // Validate page title
    await expect(page).toHaveTitle(/Playwright/i);

    // Locate the table header using data-attr
    const nameHeader = page.getAttribute('name-header');
    //const nameHeader = page.locator('[data-attr="name-header"]');
    await expect(nameHeader).toBeVisible();
    console.log('Name header is visible');
});