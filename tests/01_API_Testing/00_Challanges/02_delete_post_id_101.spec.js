import {test, expect} from "@playwright/test";

// Challenge: Delete a single post with id 101 and verify the response status code is 200 (or 404 in real API)
test("Delete single post - id 101", async ({request}) => {
    const url = "https://jsonplaceholder.typicode.com/posts/101";
    const deleteResponse = await request.delete(url);
    // jsonplaceholder returns 200 for delete, but in real API it should be 404
    expect(deleteResponse.status()).toBe(200);
});