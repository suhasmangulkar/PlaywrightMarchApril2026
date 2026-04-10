import {test, expect} from '@playwright/test';

test('Check any Checkbox and validate', async ({page}) => {
    const url = "https://dd-demo-tau.vercel.app/web_elements.html#6-checkbox";
    await page.goto(url);
    await page.setViewportSize({ width: 1024, height: 768 });
    //await page.waitForTimeout(3000);
    // Validate page title
    await expect(page).toHaveTitle(/Playwright/i);

    // locate the checkbox
    const subscribeCheckbox = page.locator('#subscribeChk');
    // Check the checkbox
    await subscribeCheckbox.check();
    console.log('Subscribe Checkbox is checked');
    expect(await subscribeCheckbox.isChecked()).toBeTruthy();
});