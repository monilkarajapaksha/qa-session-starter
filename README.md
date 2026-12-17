# QA Session Starter

Playwright + TypeScript exercises against two public practice sites:
[SauceDemo](https://www.saucedemo.com) (UI) and
[Restful Booker](https://restful-booker.herokuapp.com) (API).

## Setup

1. Install [Node.js](https://nodejs.org) (current LTS).
2. `npm install`
3. `npx playwright install chromium firefox`
4. Check your setup: `npx playwright test tests/login.spec.ts --project=chromium`

For exercise 5 you also need [k6](https://grafana.com/docs/k6/latest/set-up/install-k6/)
(macOS: `brew install k6`).

## Useful commands

| Command | What it does |
|---|---|
| `npx playwright test` | Run all tests in Chromium and Firefox |
| `npx playwright test --project=chromium` | Run in Chromium only |
| `npx playwright test --headed` | Watch the browser while tests run |
| `npx playwright test --ui` | Open UI mode |
| `npx playwright show-report` | Open the last HTML report |

`tests/broken.spec.ts` fails on purpose, so a full run is red until you finish exercise 2.

## Exercises

1. **Read and run the model test.** Run `tests/login.spec.ts` with `--headed` and
   identify the Arrange, Act and Assert steps.
2. **Fix the broken test.** Run `tests/broken.spec.ts --project=chromium --trace on`,
   use the report and trace to find the cause, and make it pass.
3. **Write a cart test with codegen.** Run
   `npx playwright codegen https://www.saucedemo.com -o tests/cart.spec.ts`.
   Log in (`standard_user` / `secret_sauce`), add an item and open the cart.
   Then clean up the generated code and add an assertion that the item is in the cart.
4. **Refactor to a Page Object.** Create `pages/LoginPage.ts` with the locators and a
   `login(username, password)` method, then use it in `tests/login.spec.ts`.
5. **Performance test with k6.** Write a script that sends GET requests to
   `https://quickpizza.grafana.com` with 5 virtual users for 30 seconds and sets a threshold
   on p95 response time. Save it as `perf/load.js` and run `k6 run perf/load.js`.
   Keep the load small: this is a shared public site.

## Bonus

Read `tests/api/booking.spec.ts`, then add a test that requests a booking ID
which does not exist and asserts a 404.
