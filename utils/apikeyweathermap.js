import dotenv from 'dotenv';

dotenv.config();

export function weatherMapQuery(url, {mapKeyName = process.env.OPEN_WEATHER_API_KEY_NAME,
    mapKeyValue = process.env.OPEN_WEATHER_API_KEY, 
    latKeyName = process.env.OPEN_WEATHER_LAT,
    lat = process.env.lat, 
    lonKeyName = process.env.OPEN_WEATHER_LON,
    lon = process.env.lon
} = {}){
    if(!mapKeyValue) throw new Error('API key is missing. Set OPEN_WEATHER_API_KEY in environment or pass key explicitly.');
    //const hasQuery = url.includes('?');
    //const formQuery = hasQuery ? '&' : '?';
    return `${url}?${latKeyName}=${lat}&${lonKeyName}=${lon}&${encodeURIComponent(mapKeyName)}=${encodeURIComponent(mapKeyValue)}`;
}