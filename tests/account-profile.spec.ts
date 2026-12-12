import { test, expect } from '@playwright/test';

test('account profile page displays the profile form', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await expect(
    page.getByRole('heading', { name: 'Account Profile Update' })
  ).toBeVisible();

  await expect(page.getByLabel('Full Name')).toBeVisible();
  await expect(page.getByLabel('Email')).toBeVisible();
  await expect(page.getByLabel('Phone Number')).toBeVisible();

  await expect(
    page.getByRole('button', { name: 'Update Profile' })
  ).toBeVisible();
});
test('user can update their profile successfully', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await page.getByLabel('Full Name').fill('David Smith');
  await page.getByLabel('Email').fill('david@example.com');
  await page.getByLabel('Phone Number').fill('+995555987654');

  await page.getByRole('button', { name: 'Update Profile' }).click();

  await expect(page.getByRole('status')).toHaveText(
    'Profile updated successfully!'
  );
});

test('user cannot submit an invalid email', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await page.getByLabel('Email').fill('invalid-email');
  await page.getByRole('button', { name: 'Update Profile' }).click();

  await expect(page.getByLabel('Email')).toBeVisible();
  await expect(page.getByLabel('Email')).toHaveJSProperty('validity.valid', false);
});

test('user cannot submit an empty full name', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await page.getByLabel('Full Name').fill('');
  await page.getByRole('button', { name: 'Update Profile' }).click();

  await expect(page.getByLabel('Full Name')).toBeVisible();
  await expect(page.getByLabel('Full Name')).toHaveJSProperty('validity.valueMissing', true);
});
