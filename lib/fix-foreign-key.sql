-- Quick Fix for Foreign Key Constraint Error (1023)
-- Run this in Supabase SQL Editor

-- Option 1: Drop and recreate the foreign key constraint
ALTER TABLE api_keys 
DROP CONSTRAINT IF EXISTS fk_api_keys_user_id;

-- Verify users exist
SELECT id, email FROM users WHERE id = '117563857216192622541';

-- Recreate the constraint
ALTER TABLE api_keys
ADD CONSTRAINT fk_api_keys_user_id 
FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;

-- Option 2: If the above doesn't work, make user_id nullable and remove FK constraint
-- ALTER TABLE api_keys 
-- DROP CONSTRAINT IF EXISTS fk_api_keys_user_id;
-- ALTER TABLE api_keys 
-- ALTER COLUMN user_id DROP NOT NULL;
