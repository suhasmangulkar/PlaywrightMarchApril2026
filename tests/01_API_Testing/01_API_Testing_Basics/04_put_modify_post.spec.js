import {test, expect} from "@playwright/test";

test.skip('Update post with id 12 and validate response', async ({request}) =>  {
    const url = "https://jsonplaceholder.typicode.com/posts/12";
    
    // Input payload for PUT request with all the fields
    const payload = {
        id: 12, 
        title: 'Updated the post title',
        body: 'This post has been updated using playwright put request',
        userId: 2
    };

    const headers = {
        'Content-type': 'application/json; charset = UTF-8'
    };

    const response = await request.put(url, {data: payload, headers: headers});

    expect(response.status()).toBe(200);
    const jsonData = await response.json();
    console.log("Response data:",jsonData);
    expect(jsonData.id).toBe(payload.id);
    expect(jsonData.userId).toBe(payload.userId);
    expect(jsonData.title).toBe(payload.title);
    expect(jsonData.body).toBe(payload.body);
});

test('PUT method - partial data', async ({request}) =>  {
    const url = "https://jsonplaceholder.typicode.com/posts/12";
    
    // Input payload for PUT request with all the fields
    const payload = {
        id: 12, 
        title: 'Updated the post title'
    };

    const headers = {
        'Content-type': 'application/json; charset = UTF-8'
    };

    const response = await request.put(url, {data: payload, headers: headers});

    expect(response.status()).toBe(200);
    const jsonData = await response.json();
    console.log("Response data:",jsonData);
    expect(jsonData.id).toBe(12);
    expect(jsonData.userId).toBeUndefined(); // Value not passed thr payload hence - undefined
    expect(jsonData.title).toBe(payload.title);
    expect(jsonData.body).toBeUndefined(); // Value not passed thr payload hence - undefined
    //expect(jsonData.body).toBe(payload.body);
});