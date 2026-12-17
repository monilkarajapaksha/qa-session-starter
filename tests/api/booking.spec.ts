// tests/api/booking.spec.ts
import { test, expect } from "@playwright/test";

const BASE = "https://restful-booker.herokuapp.com";
const headers = { Accept: "application/json" };

test("booking lifecycle: auth, create, read, update, delete", async ({
  request,
}) => {
  const auth = await request.post(`${BASE}/auth`, {
    headers,
    data: { username: "admin", password: "password123" },
  });
  const { token } = await auth.json();

  const create = await request.post(`${BASE}/booking`, {
    headers,
    data: {
      firstname: "Nimal",
      lastname: "Perera",
      totalprice: 150,
      depositpaid: true,
      bookingdates: { checkin: "2026-12-20", checkout: "2026-12-22" },
      additionalneeds: "Breakfast",
    },
  });
  expect(create.ok()).toBeTruthy();
  const { bookingid } = await create.json();

  const read = await request.get(`${BASE}/booking/${bookingid}`, { headers });
  expect((await read.json()).firstname).toBe("Nimal");

  const update = await request.patch(`${BASE}/booking/${bookingid}`, {
    headers: { ...headers, Cookie: `token=${token}` },
    data: { totalprice: 200 },
  });
  expect((await update.json()).totalprice).toBe(200);

  const del = await request.delete(`${BASE}/booking/${bookingid}`, {
    headers: { Cookie: `token=${token}` },
  });
  expect(del.status()).toBe(201); // Restful-Booker returns 201 on delete: a good discussion point
  const afterDelete = await request.get(`${BASE}/booking/${bookingid}`, {
    headers,
  });
  expect(afterDelete.status()).toBe(404);
});
test("inventory page still loads when images fail", async ({ page }) => {
  await page.route("**/*.jpg", (route) => route.abort());
  await page.goto("https://www.saucedemo.com/");
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.getByText("Products")).toBeVisible();
});
