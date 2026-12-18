# PROMPTS.md: AI prompts for today's session

## 1. Improve a bug report (slide 4)

Improve this bug report so a developer can reproduce it without asking
questions. Do not add any facts that aren't in my report; mark anything
missing as [NEEDED].

## 2. Page Object refactor (slide 7)

Refactor this Playwright test to use a LoginPage page object in
pages/LoginPage.ts. Keep getByRole, getByPlaceholder and getByTestId
locators. Then add 3 negative login tests (wrong password, empty username,
locked_out_user) with assertions on the error message.

## 3. Negative API tests (slide 9)

Here are the docs for a booking API:
https://restful-booker.herokuapp.com/apidoc/index.html
Write 5 negative Playwright API tests (missing token, invalid IDs, missing
fields, invalid dates, negative price). For each, state the status code you
expect and why.

## 4. Failure triage (slide 11)

This Playwright test failed. Explain the most likely cause and how to
confirm it.

## 5. CI pipeline job (slide 14)

Add a Playwright end-to-end job to my GitHub Actions workflow (pasted below).
It should run after the unit-test job, start the app, run the tests, and
upload the HTML report as an artifact. Use secrets for passwords. Explain
each step.

## Extra: test design from a user story

User story: "As a lecturer, I can mark a student as present, absent or late
for a lecture, and edit it within 24 hours." Write test cases using boundary
value analysis and equivalence partitioning. Include negative cases and one
security case. Put them in a table: ID, scenario, steps, expected result,
priority.

## Extra: test data

Generate 20 student records as JSON for testing an attendance system: name,
index number, email, batch. Include edge cases: very long names, Sinhala and
Tamil names in Unicode, an apostrophe in a name, a missing email and a
duplicate index number. Label each edge case.
