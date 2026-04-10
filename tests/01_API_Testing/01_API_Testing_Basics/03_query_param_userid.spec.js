import {test, expect} from "@playwright/test";

test('Fetch posts by userid and validate array count & first ID', async ({request}) => {
    const url = "https://jsonplaceholder.typicode.com/posts";
    const queryParams = { userId: 3};
    const response = await request.get(url, {params: queryParams});
    expect(response.status()).toBe(200);
    const jsonData = await response.json();
    console.log("Response data:",jsonData);

    expect(jsonData.length).toBeGreaterThan(0); // Ensure response is not empty
    expect(jsonData.length).toBe(10); // Count should be 10 as per api records
    expect(jsonData[0].id).toBe(21);

    // Validate that all posts belong to userId = 3
    for (const post of jsonData){
        expect(post.userId).toBe(3);
    }
});