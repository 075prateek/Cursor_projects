-- Migration: Add user_id to api_keys table
-- Run this SQL script in your Supabase SQL Editor to update the schema

-- Step 1: Add user_id column to api_keys table
ALTER TABLE api_keys 
ADD COLUMN IF NOT EXISTS user_id VARCHAR(255);

-- Step 2: Drop existing foreign key constraint if it exists (to avoid conflicts)
ALTER TABLE api_keys 
DROP CONSTRAINT IF EXISTS fk_api_keys_user_id;

-- Step 3: Create index on user_id for faster queries (do this before FK constraint)
CREATE INDEX IF NOT EXISTS idx_api_keys_user_id ON api_keys(user_id);

-- Step 4: Update any existing rows that might have NULL user_id
-- (Skip this if you want to keep existing data as-is)
-- UPDATE api_keys SET user_id = NULL WHERE user_id IS NULL;

-- Step 5: Create foreign key constraint
-- This ensures referential integrity between api_keys and users tables
-- Only create if all users exist in the users table
DO $$
BEGIN
  -- Check if there are any orphaned api_keys (user_id that doesn't exist in users)
  IF NOT EXISTS (
    SELECT 1 
    FROM api_keys ak
    LEFT JOIN users u ON ak.user_id = u.id
    WHERE ak.user_id IS NOT NULL AND u.id IS NULL
  ) THEN
    -- All user_ids are valid, create the constraint
    ALTER TABLE api_keys
    ADD CONSTRAINT fk_api_keys_user_id 
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;
    
    RAISE NOTICE 'Foreign key constraint created successfully';
  ELSE
    RAISE WARNING 'Cannot create foreign key constraint: orphaned api_keys found. Please clean up first.';
  END IF;
END $$;
