import {test, expect} from '@playwright/test';

test('Validate text on key press', async ({ page }) => {
    const url = "https://the-internet.herokuapp.com/key_presses";
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.setViewportSize({ width: 1024, height: 768 });
    await expect(page).toHaveTitle(/The Internet/);

    const inputField = page.locator('#target');
    const resultField = page.locator('#result');
    await inputField.press('CapsLock'); // press() used to press special keys(caps lock, enter, tab, etc.)
    console.log(await resultField.textContent());
    expect(resultField).toHaveText('You entered: CAPS_LOCK');
    await inputField.clear(); // here it is validating delete button
    await page.keyboard.insertText('suhas');

    //await inputField.fill("suhas");
    //await inputField.pressSequentially('Shift', 'r'); // pressSequentially() used to press multiple keys in sequence
    console.log(await resultField.textContent());
    expect(resultField).toHaveText('You entered: R');
});