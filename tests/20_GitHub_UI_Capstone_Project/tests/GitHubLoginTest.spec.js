import {test, expect} from '@playwright/test';
import { GitHubLoginPage } from '../pages/GitHubLoginPage';

test.describe('GitHub UI Login page scenarios', ()=>{
    test('GitHub UI login test', async ({ page }) => {
        const url = process.env.GITHUB_URL;
        const loginUrl = process.env.GITHUB_LOGIN_URL;
        const username = process.env.GITHUB_USERNAME;
        const password = process.env.GITHUB_PASSWORD;
        
        const ghLoginPage = new GitHubLoginPage(page);

        await ghLoginPage.navigate(loginUrl);
        await expect(page).toHaveTitle(/Sign in to GitHub/i);

        await ghLoginPage.login(username, password);
        const currentUrl = await ghLoginPage.getCurrentUrl();

        console.log("URL after login:", currentUrl);
        expect(currentUrl).toMatch(url);
    });

    test('GitHub UI login failed test', async ({ page }) => {
        const url = process.env.GITHUB_URL;
        const loginUrl = process.env.GITHUB_LOGIN_URL;
        const username = process.env.GITHUB_INCORRECT_USERNAME;
        const password = process.env.GITHUB_PASSWORD;
        
        const ghLoginPage = new GitHubLoginPage(page);

        await ghLoginPage.navigate(loginUrl);
        await expect(page).toHaveTitle(/Sign in to GitHub/i);

        await ghLoginPage.login(username, password);
        
        await expect(ghLoginPage.incorrectLoginAlert).toBeVisible();
    });
});