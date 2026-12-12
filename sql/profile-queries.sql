-- Account Profile Update - SQL Practice
-- These are educational examples.
-- The project does not currently use a real SQL database.

-- 1. Retrieve a profile by ID
SELECT id, full_name, email, phone
FROM profiles
WHERE id = 1;

-- 2. Find a profile by email
SELECT id, full_name, email, phone
FROM profiles
WHERE email = 'alex@example.com';

-- 3. Find duplicate email addresses
SELECT email, COUNT(*) AS total
FROM profiles
GROUP BY email
HAVING COUNT(*) > 1;

-- 4. Find profiles with missing names or email addresses
SELECT id, full_name, email
FROM profiles
WHERE full_name IS NULL
   OR TRIM(full_name) = ''
   OR email IS NULL
   OR TRIM(email) = '';

-- 5. Update a profile
UPDATE profiles
SET full_name = 'David Smith',
    email = 'david@example.com',
    phone = '+995555987654'
WHERE id = 1;
