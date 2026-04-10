import {test, expect} from '@playwright/test';
import * as fs from 'fs';

test.describe('Data-Driven POST requests', () => {

    // Read JSON array from file
    const filePath = "files/postsData.json";
    const postsData = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    // Define headers seperately
    const headers = {
        'Content-type': 'application/json; charset=UTF-8'
    };

    // Iterate over each data sets
    for(const postData of postsData){
        // javascript 'Interpolation' concept -> ${postData.userId}
        test(`Create post for userId ${postData.userId}`, async ({request}) => {
            const url = "https://jsonplaceholder.typicode.com/posts";

            // Send POST request
            const response = await request.post(url, {
                data: postData,
                headers: headers
            });

            // Validate the status code
            expect(response.status()).toBe(201);

            // Parse JSON response - deserialize object data to json
            const jsonData = await response.json();
            console.log(`Response for userId ${postData.userId}`, jsonData);

            // Validate response fields
            expect(jsonData.title).toBe(postData.title);
            expect(jsonData.body).toBe(postData.body);
            expect(jsonData.userId).toBe(postData.userId);
            expect(typeof jsonData.id).toBe('number'); // Validate data type of id
        });
    }

});