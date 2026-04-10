import {test, expect} from "@playwright/test";
import * as fs from 'fs';
//import {parse} from 'csv-parse/sync';
import * as xlsx from 'xlsx';
// install library using command: npm install csv-parse - it will add dependancy of 
// csv-parse in package.json file

test.describe('Data-Driver POST Requests using CSV', () => {
    // Read excel file and parse into objects
    /*const filePath = "files/postsData.xlsx";
    const csvContent = fs.readFileSync(filePath, 'utf-8');

    const records = parse(csvContent, {
        columns: true, // Use first row as keys
        skip_empty_lines: true
    });*/

    const filePath = "files/Book.xlsx";
    const workbook = xlsx.readFile(filePath);
    const worksheet = workbook.Sheets["Sheet1"];
    const records = xlsx.utils.sheet_to_json(worksheet);
    //console.log(worksheet);

    const headers = {
        'Content-type': 'application/json; charset=UTF-8' 
    };

    // Create separate test for each record
    for (const record of records){
        test(`Create post for userId ${record.userId}`, async ({request}) => {
            const url = "https://jsonplaceholder.typicode.com/posts";

            // Send post request
            const response = await request.post(url, {
                data: record,
                headers: headers
            });

            // Validate the status code
            expect(response.status()).toBe(201);

            // Parse JSON response
            const jsonData = await response.json();
            console.log(`Response for userId ${record.userId}`, jsonData);

            // Validate response fields
            expect(jsonData.title).toBe(record.title);
            expect(jsonData.body).toBe(record.body);
            expect(jsonData.userId).toBe(record.userId);
            expect(typeof jsonData.id).toBe('number');
            console.log("DDT throught excel");
        });
    }
});