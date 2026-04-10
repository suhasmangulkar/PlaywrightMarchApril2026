import { test, expect } from '@playwright/test';

test.skip('Query Parameter: fetch user id 5', async ({ request }) => {
   
    // const url = 'https://jsonplaceholder.typicode.com/posts?id=5'; // query parameter in URL
   
    const url = 'https://jsonplaceholder.typicode.com/posts';
    const queryParams = { id: 5 };
 
    // Send GET request with query parameters
    const response = await request.get(url, { params: queryParams });
    // Assert status code
    expect(response.status()).toBe(200);

    // json response (deserialization)
    const postData = await response.json();
    console.log(postData);
    expect(postData[0].id).toBe(queryParams.id);
});

// Challenge: Fetch post with id 101 using query parameter and verify the response status code is 200 and response body is empty array
test.skip('Query Parameter: fetch user id 101', async ({ request }) => {
   
    // const url = 'https://jsonplaceholder.typicode.com/posts?id=101'; // query parameter in URL
   
    const url = 'https://jsonplaceholder.typicode.com/posts';
    const queryParams = { id: 101 };
 
    // Send GET request with query parameters
    const response = await request.get(url, { params: queryParams });
    // Assert status code
    expect(response.status()).toBe(200);

    // json response (deserialization)
    const postData = await response.json();
    console.log(postData);
    expect(postData[0].id).toBe(queryParams.id);
});

// Challenge: Fetch post with invalid resource url and verify the response status code is 404
test.skip('Query Parameter: invalid resource url', async ({ request }) => {
   
    // const url = 'https://jsonplaceholder.typicode.com/pos?id=12'; // query parameter in URL
   
    const url = 'https://jsonplaceholder.typicode.com/pos';
    const queryParams = { id: 12 };
 
    // Send GET request with query parameters
    const response = await request.get(url, { params: queryParams });
    // Assert status code
    expect(response.status()).toBe(404);
});

// query param get request with multiple values id 5 & id 15
test.skip('Query Parameter: fetch user id 5 and id 15', async ({ request }) => {
   
    const url = 'https://jsonplaceholder.typicode.com/posts?id=5&id=15'; // query parameter in URL
   
    //const url = 'https://jsonplaceholder.typicode.com/posts';
    //const queryParams = { id: 5, id: 15 };
 
    // Send GET request with query parameters
    const response = await request.get(url);
    //const response = await request.get(url, { params: queryParams });
    // Assert status code
    expect(response.status()).toBe(200);

    // json response (deserialization)
    const postData = await response.json();
    console.log(postData);
    expect(postData[0].id).toBe(5);
    expect(postData[1].id).toBe(15);
});

// query param get request with multiple values id 95 & userId 10
test.skip('Query Parameter: fetch user id 95 and userId 10', async ({ request }) => {
   
    // const url = 'https://jsonplaceholder.typicode.com/posts?id=5'; // query parameter in URL
   
    const url = 'https://jsonplaceholder.typicode.com/posts';
    const queryParams = { id: 95, userId: 10 };
 
    // Send GET request with query parameters
    const response = await request.get(url, { params: queryParams });
    // Assert status code
    expect(response.status()).toBe(200);

    // json response (deserialization)
    const postData = await response.json();
    console.log(postData);
    expect(postData[0].id).toBe(queryParams.id);
    expect(postData[0].userId).toBe(queryParams.userId);
});

// query param get request with ID 1
test('Query Parameter: fetch ID 1', async ({ request }) => {
   
     const url = 'https://jsonplaceholder.typicode.com/posts?ID=1'; // query parameter in URL
   
    //const url = 'https://jsonplaceholder.typicode.com/posts';
    //const queryParams = { ID: 1 };
 
    // Send GET request with query parameters
    const response = await request.get(url);
    //const response = await request.get(url, { params: queryParams });
    // Assert status code
    expect(response.status()).toBe(200);

    // json response (deserialization)
    const postData = await response.json();
    console.log(postData);
    expect(postData.length).toBe(100); // because the query parameter key is case-sensitive and should be "id" instead of "ID"
    expect(postData[0].id).toBe(1);
});

// query param get request with invalid_key 5
test.skip('Query Parameter: fetch invalid_key 5', async ({ request }) => {
   
     const url = 'https://jsonplaceholder.typicode.com/posts?invalid_key=5'; // query parameter in URL
   
    //const url = 'https://jsonplaceholder.typicode.com/posts';
    //const queryParams = { ID: 1 };
 
    // Send GET request with query parameters
    const response = await request.get(url);
    //const response = await request.get(url, { params: queryParams });
    // Assert status code
    expect(response.status()).toBe(200);

    // json response (deserialization)
    const postData = await response.json();
    console.log(postData);
    expect(postData[0].id).toBe(100);
});