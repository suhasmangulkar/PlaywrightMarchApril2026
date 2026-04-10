import {test, expect} from '@playwright/test';

test('Check any radiobutton and validate', async ({page}) => {
    const url = "https://dd-demo-tau.vercel.app/web_elements.html#5-radio";
    await page.goto(url);
    await page.setViewportSize({ width: 1024, height: 768 });
    //await page.waitForTimeout(3000);
    // Validate page title
    await expect(page).toHaveTitle(/Playwright/i); // i is for case-insensitive matching

    // locate the radio button
    const maleRadioButton = page.locator('#maleRadio');
    // Check the radio button
    await maleRadioButton.check();
    
    console.log('Male Radio Button is selected');
    expect(await maleRadioButton.isChecked()).toBeTruthy();
});