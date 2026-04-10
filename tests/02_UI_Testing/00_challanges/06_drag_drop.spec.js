import {test, expect} from '@playwright/test';

test('Drag and drop challange test', async ({ page }) => {
    const url = "https://dd-demo-tau.vercel.app/web_elements.html#24-drag-drop";
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.setViewportSize({ width: 1024, height: 768 });
    //await expect(page).toHaveTitle(/The Internet/);

    const source = page.locator('#dragItem');
    const dest = page.locator('#dropZone');
    const msg = page.locator('#dragMsg');

    await source.dragTo(dest);
    console.log("Drag and drop action performed");
    await page.waitForTimeout(2000); // Wait to see the result of drag and drop
    expect(msg).toBeVisible();
    expect(msg).toHaveText("Dropped: Drag Me");
    console.log("Dropped message:", await msg.textContent());
});