import {test, expect} from '@playwright/test';

test('Context menu test to handle right click opened menu', async ({ page }) => {
    const url = "https://the-internet.herokuapp.com/context_menu";
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.setViewportSize({ width: 1024, height: 768 });
    await expect(page).toHaveTitle(/The Internet/);

    // Event handler/Listener for the dialog event and handle the alert
    page.on('dialog', async dialog => {
        console.log("Dialog type:", dialog.type()); // alert, confirm, prompt
        console.log("Dialog message:", dialog.message());
        await dialog.accept(); // Accept the alert
    });

    page.click('#hot-spot', { button: 'right' }); // Right-click to trigger context menu
    console.log("Right-click performed and waiting for the alert");
    await page.waitForTimeout(2000); // Wait to ensure alert is handled
    await page.close();
});