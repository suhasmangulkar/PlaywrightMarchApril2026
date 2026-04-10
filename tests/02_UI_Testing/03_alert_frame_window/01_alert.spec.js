import { test, expect } from '@playwright/test';

test('Alerts example1', async ({ page }) => {
 
    const url = "file:///C:/Users/SM125656/Downloads/SamplePage%2020.html";
    await page.goto(url);
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.waitForTimeout(3000);
 
    await expect(page).toHaveTitle(/Wallchart/);
 
    await page.waitForTimeout(1000);
    // ----------------------------------------------------------
 
// event handler for simple alert
// page.on(eventName, callback); // syntax
    page.on('dialog', async dialogParam => {
        console.log("Dialog type:", dialogParam.type()); // simple, confirm, prompt
        console.log("Dialog message:", dialogParam.message());
        await dialogParam.accept(); // accept() for OK, dismiss() for cancel
    });

    page.dblclick('#salert'); // double click to trigger alert
    console.log("Event handled for simple alert");
    await page.waitForTimeout(2000);

    await page.close();

});