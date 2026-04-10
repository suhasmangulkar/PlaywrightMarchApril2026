import {test, expect} from '@playwright/test';

// ---------- Helper to build Basic Authorization header ----------
function basicAuthHeader(username, password) {
  const token = Buffer.from(`${username}:${password}`).toString('base64');
  return `Basic ${token}`;
}
 
// ---------- Negative Case: not passing authorization details ----------
test('[Basic Auth - Success] Postman Echo basic auth without authorization', async ({ request }) => {
    const BASE_URL = 'https://postman-echo.com';
    const USER = 'postman';
    const PASS = 'password';
 
    // Authorization: Basic base64(user:pass)
    const res = await request.get(`${BASE_URL}/basic-auth`, {
        headers: {
            //Authorization: basicAuthHeader(USER, PASS),
            Accept: 'application/json',
        },
    });
 
    // Validate HTTP status
    expect(res.status(), 'Expected 401 Unathorized for missing basic auth').toBe(401);
 
    // Validate body
    /*const body = await res.json();
    // Postman Echo typically returns: { authenticated: true }
    expect(body).toMatchObject({
        authenticated: true,
    });*/
});