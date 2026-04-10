import {test, expect} from "@playwright/test";

test.skip('Query Parameter: fetch post 12', async ({ request }) => {
   
    // const url = 'https://jsonplaceholder.typicode.com/posts?id=12'; // query parameter in URL
   
    const url = 'https://jsonplaceholder.typicode.com/posts';
    const queryParams = { id: 12 };
 
    // Send GET request with query parameters
    const response = await request.get(url, { params: queryParams });
    // Assert status code
    expect(response.status()).toBe(200);

    // json response (deserialization)
    const postData = await response.json();
    console.log(postData);
    expect(postData[0].id).toBe(12);
});

// query param get request with multiple values id 5 & id 15
test('Query Parameter: fetch user id 5 and id 15', async ({ request }) => {
   
    //const url = 'https://jsonplaceholder.typicode.com/posts?id=5&id=15'; // query parameter in URL
   
    const url = 'https://jsonplaceholder.typicode.com/posts';
    //const queryParams = { id: 5, id: 15 }; // object will not allow multiple values with same key
    const queryParams1 = new URLSearchParams([['id', 5], ['id', 15]]); // for multiple values with same key
 
    // Send GET request with query parameters
    //const response = await request.get(url);
    const response = await request.get(url, { params: queryParams1 });
    // Assert status code
    expect(response.status()).toBe(200);
    
    // json response (deserialization)
    const postData = await response.json();
    expect(postData.length).toBe(2);
    console.log(postData);
    expect(postData[0].id).toBe(5);
    expect(postData[1].id).toBe(15);
});