# Account Profile Update — QA Automation Portfolio

## Project Overview

This is an independent QA automation practice project for testing an account profile update application.

The project demonstrates UI automation, API testing, input validation, SQL practice queries, automated test reporting, version control, and continuous integration using Git and GitHub.

The application allows users to view and update their full name, email address, and phone number.

## Technologies

- TypeScript
- Playwright
- Node.js
- HTML and CSS
- REST API concepts
- SQL
- Git and GitHub
- GitHub Actions

## Project Structure

- `index.html` — profile update UI
- `server.js` — local web server for the UI
- `api-server.js` — simple profile API server
- `tests/account-profile.spec.ts` — UI automation tests
- `tests/profile-api.spec.ts` — API automation tests
- `tests/example.spec.ts` — Playwright example tests
- `playwright.config.ts` — Playwright configuration
- `sql/profile-queries.sql` — illustrative SQL queries
- `.github/workflows/playwright.yml` — GitHub Actions CI workflow
- `README.md` — project documentation

## UI Automation

The UI tests cover:

- Verifying that the profile form is displayed.
- Updating profile details successfully.
- Checking invalid email validation.
- Checking required full name validation.

The tests use Playwright to interact with the application and verify expected behavior in supported browsers.

## API Automation

The API tests cover:

- Retrieving profile data using `GET /api/profile`.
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

These queries are educational examples. The project does not currently connect to a SQL database, and the queries are not executed against a real database.

## Continuous Integration (CI)

The project uses GitHub Actions to automatically run Playwright tests when changes are pushed to the `main` branch or when a pull request targets `main`.

The workflow is defined in `.github/workflows/playwright.yml`.

The CI workflow performs the following steps:

1. Checks out the repository.
2. Sets up Node.js and installs project dependencies.
3. Installs Playwright browsers and required system dependencies.
4. Starts the UI and API servers.
5. Runs Playwright tests using a single worker.
6. Executes the tests across Chromium, Firefox, and WebKit.
7. Uploads the HTML test report as a workflow artifact.

The GitHub Actions workflow has completed successfully.

## Running the Project Locally

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the UI Server

Open a terminal and run:

```bash
node server.js
```

The UI server runs at:

`http://localhost:3000`

### 3. Start the API Server

Open a second terminal and run:

```bash
node api-server.js
```

The API server runs at:

`http://localhost:3001`

### 4. Run All Playwright Tests

With both servers running, open a third terminal and run:

```bash
npx playwright test --workers=1 --reporter=list
```

### 5. Generate an HTML Test Report

```bash
npx playwright test --workers=1 --reporter=html
```

### 6. Open the HTML Report

```bash
npx playwright show-report
```

## Test Results

Latest verified full local test run:

**30 passed, 0 failed.**

The tests ran across three browser projects:

- Chromium — 10 passed
- Firefox — 10 passed
- WebKit — 10 passed

The GitHub Actions workflow has also completed successfully.

## Project Scope and Limitations

This is a learning and portfolio project, not a production application.

- The UI demonstrates client-side form validation and a success message.
- The API validates profile data and stores it in memory.
- No persistent database is connected.
- SQL queries are illustrative examples and are not executed against a real database.
- The project includes Playwright example tests for basic browser automation practice.
- The API is a simple mock service and is not intended for production use.

## Future Improvements

- Connect the API to a real database and add database validation.
- Document manual test cases.
- Add sample bug reports.
- Expand API validation and error-handling coverage.
- Add more negative and edge-case UI tests.
- Improve test reporting and failure diagnostics.

## Author

Created as a QA Automation portfolio project to demonstrate practical skills in UI testing, API testing, SQL fundamentals, version control, and continuous integration.
