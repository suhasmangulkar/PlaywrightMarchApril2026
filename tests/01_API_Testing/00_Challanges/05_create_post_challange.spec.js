import {test, expect} from '@playwright/test';

// Challange: create a new post and verify the response status code 201 & response data with input payload
test('Create a new post with id 101', async ({ request }) => {
    const url = 'https://jsonplaceholder.typicode.com/posts';
    // 
    const postData = {
        id: 101,
        title: 'Creating a new post',
        body: 'This is the content of the new post.',
        userId: 1
    };

    const headers = {
        'Content-Type': 'application/json'
    };

    const response = await request.post(url, { data: postData, headers: headers });
    expect(response.status()).toBe(201);

    const newPost = await response.json();
    console.log(newPost);
    expect(newPost.id).toBe(postData.id);
    expect(newPost.title).toBe(postData.title);
    expect(newPost.body).toBe(postData.body);
    expect(newPost.userId).toBe(postData.userId);
});