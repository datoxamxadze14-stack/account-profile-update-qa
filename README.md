# Account Profile Update — QA Automation Portfolio

## Project Overview

This is an independent QA automation practice project for testing an account profile update application.

The project demonstrates UI automation, API testing, input validation, SQL practice queries, test reporting, and version control using Git and GitHub.

The application allows users to view and update their full name, email address, and phone number.

## Technologies

- TypeScript
- Playwright
- Node.js
- HTML and CSS
- REST API concepts
- SQL
- Git and GitHub

## Project Structure

- `index.html` — profile update UI
- `server.js` — local web server for the UI
- `api-server.js` — simple profile API server
- `tests/account-profile.spec.ts` — UI automation tests
- `tests/profile-api.spec.ts` — API automation tests
- `tests/example.spec.ts` — Playwright example tests
- `playwright.config.ts` — Playwright configuration
- `sql/profile-queries.sql` — illustrative SQL queries
- `README.md` — project documentation

## UI Automation

The UI tests cover:

- Verifying that the profile form is displayed.
- Updating profile details successfully.
- Checking invalid email validation.
- Checking required full name validation.

## API Automation

The API tests cover:

- Retrieving the profile using `GET /api/profile`.
- Updating profile data using `PUT /api/profile`.
- Rejecting invalid email addresses.
- Rejecting empty full names.

The API uses in-memory data for practice purposes. Profile changes are not stored permanently and reset when the API server restarts.

## SQL Practice

The `sql/profile-queries.sql` file contains illustrative SQL examples for:

- Retrieving a profile by ID.
- Searching for a profile by email.
- Identifying duplicate email addresses.
- Finding missing profile data.
- Updating a profile.

These queries are educational examples. The project does not currently connect to a SQL database.

## Running the Project

Install dependencies:

```bash
npm install
```

Start the UI server in one terminal:

```bash
node server.js
```

Start the API server in a second terminal:

```bash
node api-server.js
```

Run all Playwright tests in a third terminal:

```bash
npx playwright test --workers=1 --reporter=list
```

Generate an HTML test report:

```bash
npx playwright test --workers=1 --reporter=html
```

Open the HTML report:

```bash
npx playwright show-report
```

## Test Results

Latest verified full test run: **30 passed, 0 failed**.

The tests ran across three browser projects:

- Chromium — 10 passed
- Firefox — 10 passed
- WebKit — 10 passed

## Project Scope and Limitations

This is a learning and portfolio project, not a production application.

- The UI demonstrates client-side form validation and a success message.
- The API validates profile data and stores it in memory.
- No persistent database is connected.
- SQL queries are examples and are not executed against a real database.
- The project includes Playwright's example tests, which are used to demonstrate basic browser automation.

## Future Improvements

- Connect the API to a real database and add database validation.
- Document manual test cases.
- Add sample bug reports.
- Integrate automated tests into a CI pipeline.
- Expand API validation and error-handling coverage.
