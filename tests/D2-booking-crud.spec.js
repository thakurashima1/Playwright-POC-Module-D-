
const { test, expect } = require('../fixtures/auth.fixture');
const { bookingData } = require('../utils/test-data');

test.describe('D2 - Booking CRUD Operations', () => {

  // Execute tests sequentially because they share bookingId
  test.describe.configure({ mode: 'serial' });

  let bookingId;

  // D2.1 - Create Booking
  test('D2.1 - Create a new booking', async ({ request }) => {

    const response = await request.post('/booking', {
      data: bookingData,
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.bookingid).toBeTruthy();

    bookingId = responseBody.bookingid;

    expect(responseBody.booking.firstname).toBe(bookingData.firstname);
    expect(responseBody.booking.lastname).toBe(bookingData.lastname);

    console.log('Booking created successfully!');
    console.log('Booking ID:', bookingId);
  });

  // D2.2 - Read Booking
  test('D2.2 - Read booking details', async ({ request }) => {

    const response = await request.get(`/booking/${bookingId}`);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.firstname).toBe(bookingData.firstname);
    expect(responseBody.lastname).toBe(bookingData.lastname);

    console.log('Booking details fetched successfully!');
  });

  // D2.3 - Update Complete Booking using PUT
  test('D2.3 - Update complete booking using PUT', async ({ request, authToken }) => {

    const updatedBooking = {
      ...bookingData,
      firstname: 'UpdatedPankaj',
      lastname: 'UpdatedKumar',
    };

    const response = await request.put(`/booking/${bookingId}`, {
      headers: {
        Cookie: `token=${authToken}`,
      },
      data: updatedBooking,
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.firstname).toBe('UpdatedPankaj');
    expect(responseBody.lastname).toBe('UpdatedKumar');

    console.log('Booking updated successfully using PUT!');
  });

  // D2.4 - Update Partial Booking using PATCH
  test('D2.4 - Update partial booking using PATCH', async ({ request, authToken }) => {

    const response = await request.patch(`/booking/${bookingId}`, {
      headers: {
        Cookie: `token=${authToken}`,
      },
      data: {
        firstname: 'PatchPankaj',
      },
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.firstname).toBe('PatchPankaj');
    expect(responseBody.lastname).toBe('UpdatedKumar');

    console.log('Booking partially updated successfully using PATCH!');
  });

  // D2.5 - Delete Booking
  test('D2.5 - Delete booking', async ({ request, authToken }) => {

    const response = await request.delete(`/booking/${bookingId}`, {
      headers: {
        Cookie: `token=${authToken}`,
      },
    });

    expect(response.status()).toBe(201);

    console.log('Booking deleted successfully!');
  });

});
