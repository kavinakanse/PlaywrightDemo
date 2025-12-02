const { test, expect } = require('@playwright/test');

test('Playwright HTTP GET - jsonplaceholder', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
  expect(response.status()).toBe(200);

  const data = await response.json();
  console.log('GET response body:', data);

  expect(data).toHaveProperty('id', 1);
  expect(typeof data.title).toBe('string');
});