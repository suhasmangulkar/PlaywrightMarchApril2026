import {test, expect} from "@playwright/test";
import {readFile} from '../../../utils/fileread.js';
import dotenv from 'dotenv';
dotenv.config();

test.describe('REST API endpoints for Repositories', ()=>{
    test.skip('Get a repository', async ({request}) => {
        const token = process.env.GITHUB_CLASSIC_TOKEN_NEW;
        const owner = process.env.GITHUB_OWNER;
        const repo = process.env.GITHUB_DEMO_REPO;
        const apiVersion = process.env.GITHUB_API_VERSION;
        const baseURL = process.env.API_BASE_URL;
        
        const headers = {
            //auth: token,
            Authorization: `Bearer ${token}`,
            'X-GitHub-Api-Version': apiVersion,
            accept: 'application/vnd.github.v3+json'
        };
        const res = await request.get(`${baseURL}/repos/${owner}/${repo}`, { headers });
        expect(res.status()).toBe(200);
        const jsonResponse = await res.json();
        expect(jsonResponse.full_name).toBe(`${owner}/${repo}`);
    });

    // Patch - 200 - send payload to update repository description from json file ready utility function
        test.skip('Update a repository', async ({request}) => {
            const token = process.env.GITHUB_CLASSIC_TOKEN_NEW;
            const owner = process.env.GITHUB_OWNER;
            const repo = process.env.GITHUB_REPO;
            const apiVersion = process.env.GITHUB_API_VERSION;
            const baseURL = process.env.API_BASE_URL;
    
            //const filePath = "files/update_an_issue_comment.json";
            //const payload = JSON.parse(fs.readFileSync(filePath, "utf-8"));
            const payload = readFile("update_a_repository.json");
            
            const headers = {
                Authorization: `Bearer ${token}`,
                'X-GitHub-Api-Version': apiVersion,
                Accept: 'application/vnd.github+json'
            };
        
            const res = await request.patch(`${baseURL}/repos/${owner}/${repo}`, 
                { data: payload, headers });
            expect(res.status()).toBe(200);
            const jsonData = await res.json();
            console.log('Response JSON:', jsonData);
            // Validate owner & repo name in the response
            expect(jsonData.body).toBe(payload.body);
        });

    // Negative - Delete - 403-Forbidden - classic token does not have access to delete a repository
    test.skip('Delete a repository with forbidden access', async ({request}) => {
        const token = process.env.GITHUB_CLASSIC_TOKEN_NEW;
        const owner = process.env.GITHUB_OWNER;
        const repo = process.env.GITHUB_DEMO_REPO;
        const apiVersion = process.env.GITHUB_API_VERSION;
        const baseURL = process.env.API_BASE_URL;
        
        const headers = {
            //auth: token,
            Authorization: `Bearer ${token}`,
            'X-GitHub-Api-Version': apiVersion,
            accept: 'application/vnd.github.v3+json'
        };
        const res = await request.delete(`${baseURL}/repos/${owner}/${repo}`, { headers });
        expect(res.status()).toBe(403);
    });

    // Delete - 204 - fine-grained token have access to delete a repository
    test.skip('Delete a repository', async ({request}) => {
        const token = process.env.GITHUB_API_FINE_GRAINED_TOKEN;
        const owner = process.env.GITHUB_OWNER;
        const repo = process.env.GITHUB_DEMO_REPO;
        const apiVersion = process.env.GITHUB_API_VERSION;
        const baseURL = process.env.API_BASE_URL;
        
        const headers = {
            //auth: token,
            Authorization: `Bearer ${token}`,
            'X-GitHub-Api-Version': apiVersion,
            accept: 'application/vnd.github.v3+json'
        };
        const res = await request.delete(`${baseURL}/repos/${owner}/${repo}`, { headers });
        expect(res.status()).toBe(204);
    });

    // Schema validation for GET repo endpoint
    test('Validate repository response schema', async ({request}) => {
        const token = process.env.GITHUB_CLASSIC_TOKEN_NEW;
        const owner = process.env.GITHUB_OWNER;
        const repo = process.env.GITHUB_DEMO_REPO;
        const apiVersion = process.env.GITHUB_API_VERSION;
        const baseURL = process.env.API_BASE_URL;
        
        const headers = {
            Authorization: `Bearer ${token}`,
            'X-GitHub-Api-Version': apiVersion,
            accept: 'application/vnd.github.v3+json'
        };
        
        const res = await request.get(`${baseURL}/repos/${owner}/${repo}`, { headers });
        expect(res.status()).toBe(200);
        
        const jsonResponse = await res.json();
        
        // Validate required fields exist
        expect(jsonResponse).toHaveProperty('id');
        expect(jsonResponse).toHaveProperty('name');
        expect(jsonResponse).toHaveProperty('full_name');
        expect(jsonResponse).toHaveProperty('owner');
        expect(jsonResponse).toHaveProperty('private');
        expect(jsonResponse).toHaveProperty('description');
        expect(jsonResponse).toHaveProperty('url');
        
        // Validate field types
        expect(typeof jsonResponse.id).toBe('number');
        expect(typeof jsonResponse.name).toBe('string');
        expect(typeof jsonResponse.private).toBe('boolean');
        expect(typeof jsonResponse.owner).toBe('object');
    });

    test.skip('List user repositories', async ({request}) => {
        const token = process.env.GITHUB_CLASSIC_TOKEN_NEW;
        const owner = process.env.GITHUB_OWNER;
        const apiVersion = process.env.GITHUB_API_VERSION;
        const baseURL = process.env.API_BASE_URL;
        
        const headers = {
            Authorization: `Bearer ${token}`,
            'X-GitHub-Api-Version': apiVersion,
            accept: 'application/vnd.github.v3+json'
        };
        
        const res = await request.get(`${baseURL}/users/${owner}/repos`, { headers });
        expect(res.status()).toBe(200);
        
        const jsonResponse = await res.json();
        expect(Array.isArray(jsonResponse)).toBe(true);
        expect(jsonResponse.length).toBeGreaterThan(0);
        expect(jsonResponse[0]).toHaveProperty('name');
        expect(jsonResponse[0]).toHaveProperty('owner');
    });

    test('Negative - Get repository with invalid owner - 404', async ({request}) => {
        const token = process.env.GITHUB_CLASSIC_TOKEN_NEW;
        const apiVersion = process.env.GITHUB_API_VERSION;
        const baseURL = process.env.API_BASE_URL;
        
        const headers = {
            Authorization: `Bearer ${token}`,
            'X-GitHub-Api-Version': apiVersion,
            accept: 'application/vnd.github.v3+json'
        };
        
        const res = await request.get(`${baseURL}/repos/nonexistentuser12345/nonexistrepo`, { headers });
        expect(res.status()).toBe(404);
    });
});