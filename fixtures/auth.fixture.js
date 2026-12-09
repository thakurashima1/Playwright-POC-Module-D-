
const { test: base, expect } = require('@playwright/test');

const test = base.extend({
  authToken: async ({ request }, use) => {
    const response = await request.post('/auth', {
      data: {
        username: process.env.API_USERNAME,
        password: process.env.API_PASSWORD,
      },
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.token).toBeTruthy();

    await use(responseBody.token);
  },
});

module.exports = {
  test,
  expect,
};
