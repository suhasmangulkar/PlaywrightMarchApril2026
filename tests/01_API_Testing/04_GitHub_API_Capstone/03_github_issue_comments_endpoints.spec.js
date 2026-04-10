import {test, expect} from "@playwright/test";
import dotenv from 'dotenv';
import {readFile} from '../../../utils/fileread.js';
dotenv.config();

test.describe('REST API endpoints for Issue Comments', ()=>{

    test.skip('Get a list of issue comments for a repository', async ({request}) => {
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
    
        const res = await request.get(`${baseURL}/repos/${owner}/${repo}/issues/comments`, { headers });
        expect(res.status()).toBe(200);
        const jsonData = await res.json();
        console.log('Response JSON:', jsonData);
        // Validate owner & repo name in the response
        expect(jsonData[0].url).toContain(`${owner}/${repo}`);
    });

    // Correlation test - get an issue comment
    test.skip('Get an issue comment', async ({request}) => {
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
    
        // Request to get list of issue comments. Also get and store comment id from response
        const res = await request.get(`${baseURL}/repos/${owner}/${repo}/issues/comments`, { headers });
        expect(res.status()).toBe(200);
        const jsonData = await res.json();
        // Capture comment id from the reponse to get an issue comment
        const commentId = jsonData[0].id;

        const response = await request.get(`${baseURL}/repos/${owner}/${repo}/issues/comments/${commentId}`, { headers });
        expect(response.status()).toBe(200);
        const jsonresponse = await response.json();
        expect(jsonresponse.url).toContain(`${owner}/${repo}`);
    });

    // Patch - 200 - send payload to update an issue comment from json file ready utility function
    test('Update an issue comment', async ({request}) => {
        const token = process.env.GITHUB_API_FINE_GRAINED_TOKEN;
        const owner = process.env.GITHUB_OWNER;
        const repo = process.env.GITHUB_REPO;
        const apiVersion = process.env.GITHUB_API_VERSION;
        const baseURL = process.env.API_BASE_URL;
        const commentId = process.env.GITHUB_ISSUE_COMMENT_ID;

        //const filePath = "files/update_an_issue_comment.json";
        //const payload = JSON.parse(fs.readFileSync(filePath, "utf-8"));
        const payload = readFile("update_an_issue_comment.json");
        
        const headers = {
            Authorization: `Bearer ${token}`,
            'X-GitHub-Api-Version': apiVersion,
            Accept: 'application/vnd.github+json'
        };
    
        const res = await request.patch(`${baseURL}/repos/${owner}/${repo}/issues/comments/${commentId}`, 
            { data: payload, headers });
        expect(res.status()).toBe(200);
        const jsonData = await res.json();
        console.log('Response JSON:', jsonData);
        // Validate owner & repo name in the response
        expect(jsonData.body).toBe(payload.body);
    });

    test.skip('Get a list of issue comments', async ({request}) => {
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
    
        const res = await request.get(`${baseURL}/repos/${owner}/${repo}/issues/1/comments`, { headers });
        expect(res.status()).toBe(200);
        const jsonData = await res.json();
        console.log('Response JSON:', jsonData);
        // Validate owner & repo name in the response
        expect(jsonData[0].url).toContain(`${owner}/${repo}`);
    });
});