# Account Profile Update — QA Automation Portfolio

## Project Overview

This is an independent QA automation practice project for testing an account profile update application.

The project demonstrates UI automation, API testing, input validation, test reporting, and version control using Git and GitHub.

The application allows users to view and update their full name, email address, and phone number.

## Technologies

- TypeScript
- Playwright
- Node.js
- HTML and CSS
- REST API concepts
- Git and GitHub

## Project Structure

- `index.html` — profile update UI
- `server.js` — local web server for the UI
- `api-server.js` — simple profile API server
- `tests/account-profile.spec.ts` — UI automation tests
- `tests/profile-api.spec.ts` — API automation tests
- `tests/example.spec.ts` — Playwright example tests
- `playwright.config.ts` — Playwright configuration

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

The latest full local test run completed successfully with all discovered tests passing.

The project currently includes UI tests, API tests, and Playwright example tests.

## Project Scope and Limitations

This is a learning and portfolio project, not a production application.

- The UI demonstrates client-side form validation and a success message.
- The API validates profile data and stores it in memory.
- No persistent database is currently connected.
- SQL examples, manual test documentation, and CI integration are planned improvements.

## Future Improvements

- Add SQL queries and database validation examples.
- Document manual test cases.
- Add sample bug reports.
- Integrate automated tests into a CI pipeline.
- Expand API validation and error-handling coverage.
