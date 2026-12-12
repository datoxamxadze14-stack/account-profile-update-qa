import { test, expect } from '@playwright/test';

test.beforeEach(async ({ request }) => {
  // Reset the profile to its original values before each test.
  const response = await request.put('http://localhost:3001/api/profile', {
    data: {
      fullName: 'Alex Morgan',
      email: 'alex@example.com',
      phone: '+995555123456'
    }
  });

  expect(response.status()).toBe(200);
});

test('GET /api/profile returns the profile', async ({ request }) => {
  const response = await request.get('http://localhost:3001/api/profile');

  expect(response.status()).toBe(200);

  const profile = await response.json();

  expect(profile).toHaveProperty('id', 1);
  expect(profile).toHaveProperty('fullName', 'Alex Morgan');
  expect(profile).toHaveProperty('email', 'alex@example.com');
  expect(profile).toHaveProperty('phone', '+995555123456');
});

test('PUT /api/profile updates the profile', async ({ request }) => {
  const response = await request.put('http://localhost:3001/api/profile', {
    data: {
      fullName: 'David Test',
      email: 'david@example.com',
      phone: '+995555000000'
    }
  });

  expect(response.status()).toBe(200);

  const result = await response.json();

  expect(result.message).toBe('Profile updated successfully');
  expect(result.profile.fullName).toBe('David Test');
  expect(result.profile.email).toBe('david@example.com');
});

test('PUT /api/profile rejects an invalid email', async ({ request }) => {
  const response = await request.put('http://localhost:3001/api/profile', {
    data: {
      fullName: 'David Test',
      email: 'invalid-email',
      phone: '+995555000000'
    }
  });

  expect(response.status()).toBe(400);
  expect(await response.json()).toEqual({
    error: 'Valid email is required'
  });
});

test('PUT /api/profile rejects an empty full name', async ({ request }) => {
  const response = await request.put('http://localhost:3001/api/profile', {
    data: {
      fullName: '   ',
      email: 'david@example.com',
      phone: '+995555000000'
    }
  });

  expect(response.status()).toBe(400);
  expect(await response.json()).toEqual({
    error: 'Full name is required'
  });
});