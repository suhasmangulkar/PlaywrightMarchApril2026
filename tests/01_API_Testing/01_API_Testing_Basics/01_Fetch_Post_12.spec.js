import {test, expect} from "@playwright/test";

test.skip ("Fetch single post - id 12", async ({request}) => {
    const url = "https://jsonplaceholder.typicode.com/posts/12";

    // Send GET request
    const response = await request.get(url);

    // Assert status code
    expect(response.status()).toBe(200);
    console.log("Response without converting to json " + response);

    // json response (deseriliazation)
    const postData = await response.json();
    console.log(postData);

    expect(postData.id).toBe(12);
    expect(postData.userId).toBe(2);
    expect(postData.title).toBe("in quibusdam tempore odit est dolorem");
    expect(postData.body).toBeTruthy();
});

test.skip ("Fetch single post - id 101", async ({request}) => {
    const url = "https://jsonplaceholder.typicode.com/posts/101";

    // Send GET request
    const response = await request.get(url);

    // Assert status code
    expect(response.status()).toBe(404);

    // json response (deseriliazation)
    // const postData = await response.json();
    // console.log(postData);

    // expect(postData.id).toBe(12);
    // expect(postData.userId).toBe(2);
    // expect(postData.title).toBe("in quibusdam tempore odit est dolorem");
    // expect(postData.body).toBeTruthy();
});