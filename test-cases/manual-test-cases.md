# Manual Test Cases — Account Profile Update

## Project Information

- **Project:** Account Profile Update QA
- **Feature:** Account Profile Update
- **Test Type:** Manual Testing
- **Priority:** High

## TC-001: Verify Profile Page Loads

**Objective:** Verify that the profile page loads correctly.

**Preconditions:** The application server is running.

**Steps:**
1. Open `http://localhost:3000/` in a browser.
2. Observe the profile form.

**Expected Result:**
- The profile form is displayed.
- Full Name, Email, and Phone Number fields are visible.
- The Update Profile button is visible.

**Actual Result:** The page loaded successfully, and all required form elements were visible.

**Status:** Passed

---

## TC-002: Update Profile With Valid Data

**Objective:** Verify that a user can update their profile with valid information.

**Preconditions:** The profile page is open.

**Steps:**
1. Enter `Alex Johnson` in the Full Name field.
2. Enter `alex.johnson@example.com` in the Email field.
3. Enter `+995599123456` in the Phone Number field.
4. Click **Update Profile**.

**Expected Result:**
- The form accepts the valid data.
- The success message `Profile updated successfully!` is displayed.

**Actual Result:** The valid data was accepted, and the success message was displayed.

**Status:** Passed

---

## TC-003: Reject Invalid Email Address

**Objective:** Verify that the form rejects an invalid email address.

**Preconditions:** The profile page is open.

**Steps:**
1. Enter `Alex Johnson` in the Full Name field.
2. Enter `invalid-email` in the Email field.
3. Enter `+995599123456` in the Phone Number field.
4. Click **Update Profile**.

**Expected Result:**
- The browser prevents form submission.
- The user is prompted to enter a valid email address.

**Actual Result:** The browser displayed email validation asking for an `@` symbol and prevented submission.

**Status:** Passed

---

## TC-004: Reject Empty Full Name

**Objective:** Verify that the Full Name field is required.

**Preconditions:** The profile page is open.

**Steps:**
1. Clear the Full Name field.
2. Enter `alex@example.com` in the Email field.
3. Enter `+995599123456` in the Phone Number field.
4. Click **Update Profile**.

**Expected Result:**
- The form does not submit.
- The browser indicates that the Full Name field is required.

**Actual Result:** The browser displayed `Please fill out this field` and prevented submission.

**Status:** Passed

---

## TC-005: Verify Profile Update With Different Valid Data

**Objective:** Verify that the user can submit a different set of valid profile details.

**Preconditions:** The profile page is open.

**Steps:**
1. Enter `Maria Smith` in the Full Name field.
2. Enter `maria.smith@example.com` in the Email field.
3. Enter `+995577654321` in the Phone Number field.
4. Click **Update Profile**.

**Expected Result:**
- The form accepts the valid information.
- The success message is displayed.

**Actual Result:** The valid data was accepted, and the success message was displayed.

**Status:** Passed

---

## Test Execution Summary

| Metric | Result |
|---|---:|
| Total Test Cases | 5 |
| Passed | 5 |
| Failed | 0 |
| Not Run | 0 |

**Overall Result:** PASS

**Notes:** All five manual test cases were executed successfully in the browser. The invalid email and empty Full Name tests were blocked by browser-side form validation.