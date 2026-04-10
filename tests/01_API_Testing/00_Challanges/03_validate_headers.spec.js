import {test, expect} from "@playwright/test";

// Challenge: Validate that the response headers for a GET request to /posts/1 contain the expected content-type
test("Validate headers for GET request: id 12", async ({request}) => {
    const url = "https://jsonplaceholder.typicode.com/posts/12";
    const response = await request.get(url);

    // Verify the status code
    expect(response.status()).toBe(200);
    //const reponseData = await response.json();
    const headers = response.headers();
    // Verify respnse contains header as "content-type"
    expect(response.headers()).toHaveProperty("content-type");
    expect(response.headers()["content-type"]).toContain("application/json");
    console.log("Response Headers:", response.headers());
});