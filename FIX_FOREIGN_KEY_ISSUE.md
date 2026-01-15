# Fix Foreign Key Constraint Issue (Error 1023)

If you're getting error code 1023 when creating API keys, it's likely a foreign key constraint issue.

## Quick Fix

Run this SQL in your Supabase SQL Editor to fix the foreign key constraint:

```sql
-- Step 1: Drop the existing foreign key constraint if it exists
ALTER TABLE api_keys 
DROP CONSTRAINT IF EXISTS fk_api_keys_user_id;

-- Step 2: Verify users exist and have proper IDs
SELECT id, email FROM users LIMIT 10;

-- Step 3: Check if there are any orphaned api_keys
SELECT ak.id, ak.user_id, u.id as user_exists
FROM api_keys ak
LEFT JOIN users u ON ak.user_id = u.id
WHERE ak.user_id IS NOT NULL AND u.id IS NULL;

-- Step 4: Recreate the foreign key constraint
ALTER TABLE api_keys
ADD CONSTRAINT fk_api_keys_user_id 
FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;

-- Step 5: Verify the constraint was created
SELECT 
    tc.constraint_name, 
    tc.table_name, 
    kcu.column_name,
    ccu.table_name AS foreign_table_name,
    ccu.column_name AS foreign_column_name 
FROM information_schema.table_constraints AS tc 
JOIN information_schema.key_column_usage AS kcu
  ON tc.constraint_name = kcu.constraint_name
JOIN information_schema.constraint_column_usage AS ccu
  ON ccu.constraint_name = tc.constraint_name
WHERE tc.constraint_type = 'FOREIGN KEY' 
  AND tc.table_name = 'api_keys';
```

## Alternative: Make Foreign Key Optional

If you want to allow API keys without a user_id (for backward compatibility):

```sql
-- Drop the foreign key constraint
ALTER TABLE api_keys 
DROP CONSTRAINT IF EXISTS fk_api_keys_user_id;

-- The user_id column will still exist, but won't have a foreign key constraint
-- This allows more flexibility but less data integrity
```

## Verify Your Setup

1. **Check if user_id column exists:**
```sql
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'api_keys' AND column_name = 'user_id';
```

2. **Check if users table has the expected user:**
```sql
SELECT id, email, name 
FROM users 
WHERE email = 'your-email@example.com';
```

3. **Check the exact user ID format:**
```sql
SELECT id, email FROM users LIMIT 5;
```

## Common Issues

1. **User ID mismatch**: The user_id you're trying to insert doesn't match any user.id in the users table
2. **Data type mismatch**: user_id is stored as a different type than users.id
3. **Constraint not created**: The foreign key constraint wasn't created properly

## After Running the Fix

1. Restart your Next.js dev server
2. Try creating an API key again
3. Check the terminal for any new errors
