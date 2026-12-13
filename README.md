# Account Profile Update — QA Automation Portfolio

## Project Overview

This is an independent QA automation portfolio project focused on testing an account profile update application.

The project demonstrates practical skills in UI automation, API testing, input validation, SQL fundamentals, cross-browser testing, version control, and continuous integration using GitHub Actions.

The application allows users to view and update their full name, email address, and phone number.

## Technologies

- TypeScript
- Playwright
- Node.js
- HTML and CSS
- REST API Testing
- SQL
- Git and GitHub
- GitHub Actions

## Project Structure

- `index.html` — profile update UI
- `server.js` — local web server for the UI
- `api-server.js` — mock profile API server
- `tests/account-profile.spec.ts` — UI automation tests
- `tests/profile-api.spec.ts` — API automation tests
- `tests/example.spec.ts` — Playwright example tests
- `playwright.config.ts` — Playwright configuration
- `sql/profile-queries.sql` — illustrative SQL queries
- `.github/workflows/playwright.yml` — GitHub Actions CI workflow
- `README.md` — project documentation

## UI Automation

The UI automation tests cover:

- Verifying that the profile form is displayed correctly.
- Updating profile details successfully.
- Validating invalid email addresses.
- Verifying required full name validation.

Playwright automates browser interactions and verifies expected application behavior.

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

GitHub Actions automatically runs Playwright tests when changes are pushed to the `main` branch or when a pull request targets `main`.

The workflow is defined in `.github/workflows/playwright.yml`.

The CI workflow:

1. Checks out the repository.
2. Sets up Node.js and installs project dependencies.
3. Installs Playwright browsers and required system dependencies.
4. Starts the UI and API servers.
5. Runs the Playwright test suite using a single worker.
6. Executes tests across Chromium, Firefox, and WebKit.
7. Uploads the HTML test report as a workflow artifact.

### CI/CD Pipeline

[View GitHub Actions Workflow Runs](https://github.com/datoxamxadze14-stack/account-profile-update-qa/actions)

The GitHub Actions workflow has completed successfully.

## Running the Project Locally

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the UI Server

Run this command in the first terminal:

```bash
node server.js
```

The UI server runs at `http://localhost:3000`.

### 3. Start the API Server

Run this command in a second terminal:

```bash
node api-server.js
```

The API server runs at `http://localhost:3001`.

### 4. Run All Playwright Tests

With both servers running, open a third terminal:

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

Latest verified full test run: **30 passed, 0 failed**.

The tests ran across three browser projects:

- Chromium — 10 passed
- Firefox — 10 passed
- WebKit — 10 passed

The GitHub Actions workflow also completed successfully.

## Project Scope and Limitations

This is a learning and portfolio project, not a production application.

- The UI demonstrates client-side form validation and a success message.
- The API validates profile data and stores it in memory.
- No persistent database is connected.
- SQL queries are educational examples and are not executed against a real database.
- The project includes Playwright example tests for basic browser automation practice.
- The API is a mock service and is not intended for production use.

## Future Improvements

- Connect the API to a real database and add database validation.
- Document manual test cases.
- Add sample bug reports.
- Expand API validation and error-handling coverage.
- Add more negative and edge-case UI tests.
- Improve test reporting and failure diagnostics.

## Author

Created as a QA Automation portfolio project to demonstrate practical skills in UI testing, API testing, SQL fundamentals, cross-browser testing, version control, and continuous integration.