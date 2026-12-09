
const { test, expect } = require('@playwright/test');

test.describe('D3 - Response Schema Validation', () => {

  test('D3.1 - Validate booking response structure and field types', async ({ request }) => {

    // Send GET request to retrieve booking IDs
    const response = await request.get('/booking');

    // Verify response status
    expect(response.status()).toBe(200);

    // Convert response into JSON
    const responseBody = await response.json();

    // Verify response is an array
    expect(Array.isArray(responseBody)).toBe(true);

    // Verify at least one booking is available
    expect(responseBody.length).toBeGreaterThan(0);

    // Verify booking ID field and its data type
    expect(typeof responseBody[0].bookingid).toBe('number');

    console.log('Booking list response structure validated!');
  });

  test('D3.2 - Validate individual booking field types', async ({ request }) => {

    // Create a booking for validation
    const createResponse = await request.post('/booking', {
      data: {
        firstname: 'Pankaj',
        lastname: 'Kumar',
        totalprice: 1500,
        depositpaid: true,
        bookingdates: {
          checkin: '2026-12-20',
          checkout: '2026-12-25',
        },
        additionalneeds: 'Breakfast',
      },
    });

    expect(createResponse.status()).toBe(200);

    const createBody = await createResponse.json();
    const bookingId = createBody.bookingid;

    // Retrieve the created booking
    const response = await request.get(`/booking/${bookingId}`);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    // Validate string fields
    expect(typeof responseBody.firstname).toBe('string');
    expect(typeof responseBody.lastname).toBe('string');

    // Validate number field
    expect(typeof responseBody.totalprice).toBe('number');

    // Validate boolean field
    expect(typeof responseBody.depositpaid).toBe('boolean');

    // Validate bookingdates object
    expect(typeof responseBody.bookingdates).toBe('object');
    expect(typeof responseBody.bookingdates.checkin).toBe('string');
    expect(typeof responseBody.bookingdates.checkout).toBe('string');

    // Validate additionalneeds field
    expect(typeof responseBody.additionalneeds).toBe('string');

    console.log('Individual booking field types validated!');

    // Clean up: Delete the created booking
    const authResponse = await request.post('/auth', {
      data: {
        username: process.env.API_USERNAME,
        password: process.env.API_PASSWORD,
      },
    });

    expect(authResponse.status()).toBe(200);

    const authBody = await authResponse.json();

    const deleteResponse = await request.delete(`/booking/${bookingId}`, {
      headers: {
        Cookie: `token=${authBody.token}`,
      },
    });

    expect(deleteResponse.status()).toBe(201);

    console.log('Test booking deleted successfully!');
  });

});
