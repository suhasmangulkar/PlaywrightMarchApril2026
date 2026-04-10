import { test, expect } from '@playwright/test';

test('browser commands', async ({ page }) => {
 
  await page.goto('https://www.wikipedia.org/');
  await page.waitForTimeout(3000);  // wait to see the action (debug/ demo purpose)
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Wikipedia/);
 
//   Navigate to herokuapp
    await page.goto('https://the-internet.herokuapp.com/');
    await page.waitForTimeout(3000);  // wait to see the action (debug/ demo purpose)
 
    // Go back to previous page
    await page.goBack();
    await page.waitForTimeout(3000);  // wait to see the action (debug/ demo purpose)  
 
    // Go forward to next page
    await page.goForward();
    await page.waitForTimeout(3000);  // wait to see the action (debug/ demo purpose)
 
    // Reload the current page
    await page.reload();
    await page.waitForTimeout(2000);  // wait to see the action (debug/ demo purpose)  
 
    // retrieve current URL
    const currentURL = page.url();
    console.log('Current URL is: ' + currentURL);
 
    // retrieve page content
    const pageContent = await page.content();
    console.log('Page content length: ' + pageContent.length);
 
    // retrieve window handle - not directly available in Playwright
    // but we can retrieve the page object which represents a single tab or window
    console.log('Page object: ' + page);
 
    // minimize browser window - not directly available in Playwright
    // but we can set viewport size to a small value to simulate minimized window
    await page.setViewportSize({ width: 300, height: 200 });
    await page.waitForTimeout(3000);  // wait to see the action (debug/ demo purpose)
 
    // resize browser window - set viewport size
    // await page.getViewportSize(); // get current viewport size
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.waitForTimeout(3000);  // wait to see the action (debug/ demo purpose)
 
    // close browser window - closes the page
    await page.close();
 
});

test.skip('link example', async ({ page }) => {
 
  await page.goto('https://dd-demo-tau.vercel.app/web_elements.html');
  // await page.waitForTimeout(1000);
 
  await expect(page).toHaveTitle(/Playwright/);
 
  // Scroll to the button section
  // const locLink = page.getByRole("link", { name: 'Go to Text Input'});
  // const locLink = page.getByRole('link', { name: 'Go to Text Input'});
  // const locLink = page.getByText('Go to Text Input'); // entire text
  // const locLink = page.getByText('Go to Text'); // partial text also works
  // const locLink = page.getByText('Go to Text', { exact: false }); // partial text also works
  // const locLink = page.getByText('Go to Text', { exact: true }); // partial text will not work
 
    // const locLink = page.locator('#internalLink'); // locate using id selector (css selector)
 
  // chaining
  const locLink = page.locator("#mainContent").locator("section[id='13-links']").getByRole('link', { name: 'Go to Text Input'});
   
  await locLink.scrollIntoViewIfNeeded(); // scroll to the element if needed
  await page.waitForTimeout(3000);
 
  await locLink.click();
 
 
 
  await page.waitForTimeout(2000);
 
  await page.close();

  //   // Scroll to the button section
//   const btnClickMe = page.locator('#clickBtn'); // locate button using id selector (css selector)
//   await btnClickMe.scrollIntoViewIfNeeded(); // scroll to the button if needed
//   await page.waitForTimeout(2000);
 
//   await btnClickMe.click();
 
});