import {test, expect} from "@playwright/test";
import dotenv from 'dotenv';
dotenv.config();

test.describe('REST API endpoints for Issue Assignees', ()=>{

    test.skip('Get a list of assignees', async ({request}) => {
        const token = process.env.GITHUB_API_FINE_GRAINED_TOKEN;
        const owner = process.env.GITHUB_OWNER;
        const repo = process.env.GITHUB_REPO;
        const apiVersion = process.env.GITHUB_API_VERSION;
        const baseURL = process.env.API_BASE_URL;
        
        const headers = {
            auth: token,
            'X-GitHub-Api-Version': apiVersion,
            Accept: 'application/vnd.github+json'
        };
    
        const res = await request.get(`${baseURL}/repos/${owner}/${repo}/assignees`, { headers });
        expect(res.status()).toBe(200);
        const jsonData = await res.json();
        console.log('Response JSON:', jsonData);
        // Validate owner name in the response
        expect(jsonData[0].login).toBe(owner);
    });

    // the assignee cannot be assigned to issue hence validate 404
    test.skip('Negative - Check if a user can be assigned', async ({request}) => {
        const token = process.env.GITHUB_API_FINE_GRAINED_TOKEN;
        const owner = process.env.GITHUB_OWNER;
        const repo = process.env.GITHUB_REPO;
        const apiVersion = process.env.GITHUB_API_VERSION;
        const baseURL = process.env.API_BASE_URL;
        
        const headers = {
            auth: token,
            'X-GitHub-Api-Version': apiVersion,
            Accept: 'application/vnd.github+json'
        };
    
        const res = await request.get(`${baseURL}/repos/${owner}/${repo}/assignees/{owner}`, { headers });
        // the assignee cannot be assigned to the issue hence validate status 404
        expect(res.status()).toBe(404);
    });
});