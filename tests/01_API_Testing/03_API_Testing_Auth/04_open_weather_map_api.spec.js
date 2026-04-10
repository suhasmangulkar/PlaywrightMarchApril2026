import {test, expect} from "@playwright/test";
import {weatherMapQuery} from "../../../utils/apikeyweathermap";
import dotenv from 'dotenv';
dotenv.config();

test.describe('Old open weather map api tests', ()=>{
    test('Old open weather map api positive get request', async ({request}) =>{
        const weather_api_url = process.env.OPEN_WEATHER_BASE_URL;
        let lat = process.env.lat;
        let lon = process.env.lon;
        const apiKey = process.env.OPEN_WEATHER_API_KEY;
        //"https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon={lon}&appid={API key}";
        const response = await request.get(`${weather_api_url}?lat=${lat}&lon=${lon}&appid=${apiKey}`);

        expect(response.status()).toBe(200);

        const jsonData = await response.json();
    
        expect(jsonData.coord.lat).toBe(Number(lat));
        expect(jsonData.coord.lon).toBe(Number(lon));
    });

    test('Old open weather map api invalid key get request', async ({request}) =>{
        const weather_api_url = process.env.OPEN_WEATHER_BASE_URL;
        let lat = process.env.lat;
        let lon = process.env.lon;
        const apiKey = process.env.OPEN_WEATHER_INVALID_API_KEY;
        //"https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon={lon}&appid={API key}";
        const response = await request.get(`${weather_api_url}?lat=${lat}&lon=${lon}&appid=${apiKey}`);

        expect(response.status()).toBe(401);
    });

    test('Old open weather map api invalid url bad get request', async ({request}) =>{
        const weather_api_url = process.env.OPEN_WEATHER_BASE_URL;
        let lat = process.env.lat;
        let lon = process.env.lon;
        const apiKey = process.env.OPEN_WEATHER_API_KEY;
        //"https://api.openweathermap.org/data/2.5/weather?la=${lat}&lon={lon}&appid={API key}";
        const response = await request.get(`${weather_api_url}?la=${lat}&lon=${lon}&appid=${apiKey}`);

        // Validate 400 - Bad request status code
        expect(response.status()).toBe(400);
    });

    test('Old open weather map built api get request by city name', async ({request}) =>{
        const weather_api_url = process.env.OPEN_WEATHER_BASE_URL;
        let lat = process.env.lat;
        let lon = process.env.lon;
        const apiKey = process.env.OPEN_WEATHER_API_KEY;
        //"https://api.openweathermap.org/data/2.5/weather?la=${lat}&lon={lon}&appid={API key}";
        const response = await request.get(`${weather_api_url}?la=${lat}&lon=${lon}&appid=${apiKey}`);

        // Validate 400 - Bad request status code
        expect(response.status()).toBe(400);
    });

    test('Old open weather map api positive get request with util function', async ({request}) =>{
        const weather_api_url = process.env.OPEN_WEATHER_BASE_URL;
        let lat = process.env.lat;
        let lon = process.env.lon;
        //const apiKey = process.env.OPEN_WEATHER_API_KEY;
        const urlWithKey = weatherMapQuery(`${weather_api_url}`);
        //"https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon={lon}&appid={API key}";
        //const response = await request.get(`${weather_api_url}?lat=${lat}&lon=${lon}&appid=${apiKey}`);
        const response = await request.get(urlWithKey);

        expect(response.status()).toBe(200);

        const jsonData = await response.json();
    
        expect(jsonData.coord.lat).toBe(Number(lat));
        expect(jsonData.coord.lon).toBe(Number(lon));
    });
});