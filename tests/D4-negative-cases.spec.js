
const { test, expect } = require('@playwright/test');

test.describe('D4 - Negative API Test Cases', () => {

  // D4.1 - Invalid Authentication Token
  test('D4.1 - Verify update booking fails with invalid token', async ({ request }) => {

    // Create a booking
    const createResponse = await request.post('/booking', {
      data: {
        firstname: 'Ashima',
        lastname: 'Thakur',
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

    // Update booking using invalid token
    const updateResponse = await request.put(`/booking/${bookingId}`, {
      headers: {
        Cookie: 'token=invalid_token_12345',
      },
      data: {
        firstname: 'UpdatedPankaj',
        lastname: 'UpdatedKumar',
        totalprice: 1500,
        depositpaid: true,
        bookingdates: {
          checkin: '2026-12-20',
          checkout: '2026-12-25',
        },
        additionalneeds: 'Breakfast',
      },
    });

    expect(updateResponse.status()).toBe(403);

    console.log('Invalid token correctly rejected!');

    // Authenticate to delete the test booking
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
  });


  // D4.2 - Missing Required Fields
  test('D4.2 - Verify booking creation fails with missing required fields', async ({ request }) => {

    const response = await request.post('/booking', {
      data: {
        firstname: 'Pankaj',
        lastname: 'Kumar',
      },
    });

    expect(response.status()).toBe(500);

    console.log('Missing required booking fields correctly rejected!');
  });


  // D4.3 - Non-existent Booking ID
  test('D4.3 - Verify non-existent booking ID returns 404', async ({ request }) => {

    const nonExistentBookingId = 999999999;

    const response = await request.get(`/booking/${nonExistentBookingId}`);

    expect(response.status()).toBe(404);

    console.log('Non-existent booking ID correctly returns 404!');
  });

});
