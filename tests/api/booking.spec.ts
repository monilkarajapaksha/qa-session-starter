import { test, expect } from '@playwright/test';

const API = 'https://restful-booker.herokuapp.com';

// API integration test: no browser UI, just HTTP requests.
test('create a booking, then read it back', async ({ request }) => {
  const booking = {
    firstname: 'Test',
    lastname: `Student-${Date.now()}`,
    totalprice: 150,
    depositpaid: true,
    bookingdates: { checkin: '2030-01-10', checkout: '2030-01-15' },
    additionalneeds: 'Breakfast',
  };

  const created = await request.post(`${API}/booking`, {
    headers: { Accept: 'application/json' },
    data: booking,
  });
  expect(created.status()).toBe(200);
  const { bookingid } = await created.json();
  expect(bookingid).toEqual(expect.any(Number));

  const fetched = await request.get(`${API}/booking/${bookingid}`, {
    headers: { Accept: 'application/json' },
  });
  expect(fetched.status()).toBe(200);
  expect(await fetched.json()).toEqual(booking);
});
