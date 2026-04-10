import {test, expect} from '@playwright/test';
import * as fs from 'fs';

// Challange: create a new post and verify the response status code 201 & response data with input payload
test('Create a new post using json file', async ({ request }) => {
    const url = 'https://jsonplaceholder.typicode.com/posts';
    
    // Read JSON data from file asynchronously hence using await here
    const filePath = 'files/newPostData.json';
    const newPostPayload = JSON.parse(await fs.promises.readFile(filePath, 'utf-8'));

    const headers = {
        'Content-Type': 'application/json'
    };

    const response = await request.post(url, { data: newPostPayload, headers: headers });
    expect(response.status()).toBe(201);

    const newPost = await response.json();
    console.log(newPost);
    expect(newPost.title).toBe(newPostPayload.title);
    expect(newPost.body).toBe(newPostPayload.body);
    expect(newPost.userId).toBe(newPostPayload.userId);
});