# Account Profile Update - QA Automation Portfolio

## Project Overview

This is a practice QA automation project for testing an account profile update form.

The application allows users to view and update their full name, email address, and phone number.

## Technologies

- TypeScript
- Playwright
- Node.js
- HTML and CSS
- Git and GitHub

## Automated Testing

The project uses Playwright to automate browser-based tests, including:

- Verifying that the profile form is displayed.
- Checking successful profile form submission.
- Validating email input.
- Checking required fields.
- Generating an HTML test report.


## Running the Tests

Install dependencies:

```bash
npm install
```

Run the Playwright tests:

```bash
npx playwright test
```

Run the tests with a readable terminal report:

```bash
npx playwright test --reporter=list
```

Generate an HTML report:

```bash
npx playwright test --reporter=html
```

Open the HTML report:

```bash
npx playwright show-report
```


## Current Test Results

Latest local test run: 12 passed.

## Project Scope and Limitations

This is an independent practice project created for learning and portfolio development. It is not a production application.

The current application demonstrates client-side form validation and a success message. It does not yet persist profile changes to a database or provide a backend API.

## Future Improvements

- Add backend API tests.
- Add database validation examples using SQL.
- Document manual test cases.
- Add bug report examples.
- Integrate automated tests into a CI pipeline.
