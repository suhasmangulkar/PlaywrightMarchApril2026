import {test, expect} from "@playwright/test";
import dotenv from 'dotenv';
dotenv.config();

test.describe('REST API endpoints for Pages', ()=>{
    
    test.fail('Negative - Get a GitHub pages site when resource not found(404)', async ({request}) => {
        const token = process.env.GITHUB_API_FINE_GRAINED_TOKEN;
        const owner = process.env.GITHUB_OWNER;
        const repo = process.env.GITHUB_REPO;
        const apiVersion = process.env.GITHUB_API_VERSION;
        const baseURL = process.env.API_BASE_URL;
        
        const headers = {
            //auth: token,
            Authorization: `Bearer ${token}`,
            'X-GitHub-Api-Version': apiVersion,
            accept: 'application/vnd.github.v3+json'
        };
        const res = await request.get(`${baseURL}/repos/${owner}/${repo}/pages`, { headers });
        console.log("Run only failed test successfully");
        const jsonData = await res.json();
        console.log("Response data:",jsonData);
        console.log("Status:",jsonData.status);
        expect(jsonData.status).toBe(404);        
        console.log("Status:",jsonData.message);
        expect(jsonData.message).toBe("Not Found");
        expect(res.status()).toBe(200);
    });
});