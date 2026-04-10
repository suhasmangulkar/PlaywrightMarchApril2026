import {test, expect} from '@playwright/test';
import {maskCredentials} from '../../utils/logincredsmask.js';
import dotenv from 'dotenv';
dotenv.config();

test.describe('GitHub UI Capstone', () => {
    test.skip('Test 1 GitHub Login test positive scenario', async ({page}) => {
        const url = process.env.GITHUB_URL;
        const loginUrl = process.env.GITHUB_LOGIN_URL;
        const username = process.env.GITHUB_USERNAME;
        const password = process.env.GITHUB_PASSWORD;
        const usernameField = page.locator('#login_field');
        const passwordField = page.locator('#password');
        const signInButton = page.locator(`input[name='commit']`);//getByLabel('Sign in');

        // Navigate directly to GitHub login page
        await page.goto(loginUrl, { waitUntil: 'domcontentloaded' });
        await expect(page).toHaveTitle(/Sign in to GitHub/i);
        console.log("Page title: ", await page.title());
        console.log("Current URL: ", page.url());

        // Login into github.com
        maskCredentials(usernameField, username);
        maskCredentials(passwordField, password);
        await signInButton.click();

        // Validate successful login by checking URL or page title
        const currentUrl = page.url();
        console.log("URL after login:", currentUrl);
        console.log("Page title: ", await page.title());
        expect(page.url()).toMatch(url);
        console.log("Test 1 passed");
    });

    test.skip('Test 2 GitHub Login failed test negative scenario', async ({page}) => {
        const loginUrl = process.env.GITHUB_LOGIN_URL;
        const username = process.env.GITHUB_INCORRECT_USERNAME;
        const password = process.env.GITHUB_PASSWORD;
        const usernameField = page.locator('#login_field');
        const passwordField = page.locator('#password');
        const signInButton = page.locator(`input[name='commit']`);//getByLabel('Sign in');
        const incorrectLoginAlert = page.getByRole('alert');

        // Navigate directly to GitHub login page
        await page.goto(loginUrl, { waitUntil: 'domcontentloaded' });
        await expect(page).toHaveTitle(/Sign in to GitHub/i);
        console.log("Page title: ", await page.title());
        console.log("Current URL: ", page.url());

        // Login into github.com using incorrect username
        maskCredentials(usernameField, username);
        maskCredentials(passwordField, password);
        await signInButton.click();

        // Validate failed login by checking for the error alert
        await expect(incorrectLoginAlert).toBeVisible();
        console.log("Test 2 passed");
    });

    test.skip('Test 3 GitHub Login empty fields test validation scenario', async ({page}) => {
        const loginUrl = process.env.GITHUB_LOGIN_URL;
        const signInButton = page.locator(`input[name='commit']`);

        // Navigate directly to GitHub login page
        await page.goto(loginUrl, { waitUntil: 'domcontentloaded' });
        await expect(page).toHaveTitle(/Sign in to GitHub/i);

        // Attempt to sign in without filling any fields
        await signInButton.click();

        // Validate validation messages appear
        const usernameField = page.locator('#login_field');
        const passwordField = page.locator('#password');
        
        await expect(usernameField).toHaveAttribute('required', 'required');
        await expect(passwordField).toHaveAttribute('required', 'required');
        console.log("Test 3 passed");
    });

    test('Test 4 GitHub Login persistence after browser refresh', async ({page}) => {
        const loginUrl = process.env.GITHUB_LOGIN_URL;
        const url = process.env.GITHUB_URL;
        const username = process.env.GITHUB_USERNAME;
        const password = process.env.GITHUB_PASSWORD;
        const usernameField = page.locator('#login_field');
        const passwordField = page.locator('#password');
        const signInButton = page.locator(`input[name='commit']`);
        const profileMenu = page.locator('summary[aria-label="View profile and more"]');

        await page.goto(loginUrl, { waitUntil: 'domcontentloaded' });
        await expect(page).toHaveTitle(/Sign in to GitHub/i);

        maskCredentials(usernameField, username);
        maskCredentials(passwordField, password);
        await signInButton.click();

        await expect(page.url()).toContain(url);

        await page.reload({ waitUntil: 'domcontentloaded' });
        await expect(page.url()).toContain(url);
        await expect(profileMenu).toBeVisible();

        console.log("Test 4 passed");
    });
});