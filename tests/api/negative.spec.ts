// tests/api/negative.spec.ts
import { test, expect } from "@playwright/test";

const BASE = "https://restful-booker.herokuapp.com";
const headers = {
  "Content-Type": "application/json",
  Accept: "application/json",
};
const validBooking = {
  firstname: "Nimal",
  lastname: "Perera",
  totalprice: 100,
  depositpaid: true,
  bookingdates: { checkin: "2026-12-20", checkout: "2026-12-22" },
  additionalneeds: "Breakfast",
};

test("negative cases: record actual responses", async ({ request }) => {
  // 1. Update a booking with no token
  const created = await request.post(`${BASE}/booking`, {
    headers,
    data: validBooking,
  });
  const { bookingid } = await created.json();
  const noToken = await request.put(`${BASE}/booking/${bookingid}`, {
    headers,
    data: validBooking,
  });
  console.log("1. Update, no token:", noToken.status());
  expect.soft(noToken.status()).toBe(403);

  // 2. Get a booking ID that doesn't exist
  const missing = await request.get(`${BASE}/booking/999999`, { headers });
  console.log("2. Unknown ID:", missing.status());
  expect.soft(missing.status()).toBe(404);

  // 3. Create a booking with firstname missing
  const { firstname: _, ...noFirstname } = validBooking;
  const noName = await request.post(`${BASE}/booking`, {
    headers,
    data: noFirstname,
  });
  console.log("3. Missing firstname:", noName.status(), await noName.text());
  expect.soft(noName.status()).toBe(400);

  // 4. Checkout before checkin
  const badDates = await request.post(`${BASE}/booking`, {
    headers,
    data: {
      ...validBooking,
      bookingdates: { checkin: "2026-12-22", checkout: "2026-12-20" },
    },
  });
  console.log("4. Checkout before checkin:", badDates.status());
  expect.soft(badDates.status()).toBe(400);

  // 5. Negative total price
  const negPrice = await request.post(`${BASE}/booking`, {
    headers,
    data: { ...validBooking, totalprice: -50 },
  });
  console.log("5. Price -50:", negPrice.status());
  expect.soft(negPrice.status()).toBe(400);

  // 6. Auth with a wrong password
  const auth = await request.post(`${BASE}/auth`, {
    headers,
    data: { username: "admin", password: "wrong" },
  });
  const authBody = await auth.text();
  console.log("6. Wrong password:", auth.status(), authBody);
  expect.soft(authBody).not.toContain('token"');
});
