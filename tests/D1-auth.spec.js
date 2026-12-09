
const { test, expect } = require('../fixtures/auth.fixture');

test('D1 - Verify user can authenticate and obtain token', async ({ authToken }) => {

  // Verify authentication token is generated
  expect(authToken).toBeTruthy();

  // Verify token is a string
  expect(typeof authToken).toBe('string');

  // Verify token is not empty
  expect(authToken.length).toBeGreaterThan(0);

  console.log('Authentication successful!');
  console.log('Token generated successfully.');

});
