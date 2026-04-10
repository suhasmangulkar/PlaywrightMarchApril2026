import {test, expect} from "@playwright/test";
import dotenv from 'dotenv';
dotenv.config();

test.describe('REST API endpoints for Issues', ()=>{
    // Positive - Get - 200 - verify owner as login in the reponse
    test('Get a list of repository issues', async ({request}) => {
        const token = process.env.GITHUB_API_FINE_GRAINED_TOKEN;
        const owner = process.env.GITHUB_OWNER;
        const repo = process.env.GITHUB_REPO;
        const apiVersion = process.env.GITHUB_API_VERSION;
        const baseURL = process.env.API_BASE_URL;
        
        const headers = {
            auth: token,
            'X-GitHub-Api-Version': apiVersion,
            accept: 'application/vnd.github.v3+json'
        };
        const res = await request.get(`${baseURL}/repos/${owner}/${repo}/issues`, { headers });
        expect(res.status()).toBe(200);
        const jsonData = await res.json();
        console.log('Response JSON:', jsonData);
        // Verify response contains array of data
        expect(jsonData.length).toBeGreaterThan(0);
        // Validate owner name in the response
        expect(jsonData[0].user.login).toBe(owner);
    });

    // Positive - Get - 200 - verify id = 3 & owner as login in the reponse
    test.skip('Get an issue', async ({request}) => {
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
        const res = await request.get(`${baseURL}/repos/${owner}/${repo}/issues/3`, { headers });
        expect(res.status()).toBe(200);
        const jsonData = await res.json();
        console.log('Response JSON:', jsonData);
        // Validate owner name in the response
        expect(jsonData.user.login).toBe(owner);
        expect(jsonData.number).toBe(3);
    });

    // Positive - Patch - 200 - verify title in payload vs response
    test.skip('Patch request to update an issue', async ({ request }) => {
        const token = process.env.GITHUB_API_FINE_GRAINED_TOKEN;
        const owner = process.env.GITHUB_OWNER;
        const repo = process.env.GITHUB_REPO;
        const apiVersion = process.env.GITHUB_API_VERSION;
        const jsonInputData = {
            "title": "Bug is resolved",
            "assignees": [
                "suhasmangulkar"
            ]
        };
        const baseURL = process.env.API_BASE_URL;

        const res = await request.patch(`${baseURL}/repos/${owner}/${repo}/issues/3`, { 
            headers : { Authorization: `Bearer ${token}`,
            'X-GitHub-Api-Version': apiVersion,
            accept: 'application/vnd.github+json' },
            data: jsonInputData
        });
        expect(res.status()).toBe(200);
        const patchJsonResponse = await res.json();
        expect(patchJsonResponse.title).toBe(jsonInputData.title);
    });

    // Positive - Post - 201 - verify title in payload vs response
    test.skip('Post request to create an issue', async ({ request }) => {
        //const token = process.env.GITHUB_API_TOKEN;
        const token = process.env.GITHUB_API_FINE_GRAINED_TOKEN;
        const owner = process.env.GITHUB_OWNER;
        const repo = process.env.GITHUB_REPO;
        const apiVersion = process.env.GITHUB_API_VERSION;
        const baseURL = process.env.API_BASE_URL;

        const jsonInputData = {
            "title": "found the bug in the code",
            "assignees": [
                "suhasmangulkar"
            ]
        };

        const res = await request.post(`${baseURL}/repos/${owner}/${repo}/issues`, { 
            headers : { Authorization: `Bearer ${token}`,
            'X-GitHub-Api-Version': apiVersion,
            accept: 'application/vnd.github+json' },
            data: jsonInputData
        });
        expect(res.status()).toBe(201);
        const postJsonResponse = await res.json();
        expect(postJsonResponse.title).toBe(jsonInputData.title);
    });
});