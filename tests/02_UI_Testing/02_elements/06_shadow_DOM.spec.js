import {test, expect} from '@playwright/test';

test('Shadow DOM example', async ({page})=>{
    const url = "https://dd-demo-tau.vercel.app/web_elements.html#22-shadow-dom";
    await page.goto(url);
    await page.setViewportSize({ width: 1024, height: 768 });
    // Validate page title
    await expect(page).toHaveTitle(/Playwright/i);
    // Locate shadow host and shadow root
    const shadowHost = page.locator('#shadowHost');
    const shadowRoot = shadowHost.evaluateHandle((host) => host.shadowRoot);
    // Locate element inside shadow DOM
    const shadowButton = page.locator('#shadowBtn');
    //await page.pause();
    await shadowButton.click();
    
    // Validate message after clicking shadow button
    const messageDiv = page.locator('#shadowMsg');
    const messageText = await messageDiv.textContent();
    console.log('Message displayed:', messageText.trim());
    expect(messageText.trim()).toBe('Shadow DOM button clicked');
});

test.only('Shadow DOM example with xpath will not click on shadow button', async ({page})=>{
    const url = "https://dd-demo-tau.vercel.app/web_elements.html#22-shadow-dom";
    await page.goto(url);
    await page.setViewportSize({ width: 1024, height: 768 });
    // Validate page title
    await expect(page).toHaveTitle(/Playwright/i);
    // Locate shadow host and shadow root
    const shadowHost = page.locator('#shadowHost');
    const shadowRoot = shadowHost.evaluateHandle((host) => host.shadowRoot);
    // Locate element inside shadow DOM
    const shadowButton = page.locator('//div[@id="shadowHost"]');
    await page.pause();
    await shadowButton.click();
    
    // Validate message after clicking shadow button
    const messageDiv = page.locator('#shadowMsg');
    const messageText = await messageDiv.textContent();
    console.log('Message displayed:', messageText.trim());
    expect(messageText.trim()).toBe('Shadow DOM button clicked');
});