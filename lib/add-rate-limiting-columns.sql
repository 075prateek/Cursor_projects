-- Migration: Add rate limiting columns to api_keys table
-- Run this SQL script in your Supabase SQL Editor

-- Add usage column (tracks current usage count)
ALTER TABLE api_keys 
ADD COLUMN IF NOT EXISTS usage INTEGER DEFAULT 0;

-- Add limit column (maximum allowed usage)
ALTER TABLE api_keys 
ADD COLUMN IF NOT EXISTS rate_limit INTEGER DEFAULT 100;

-- Create index on usage for faster queries (optional, but helpful for analytics)
CREATE INDEX IF NOT EXISTS idx_api_keys_usage ON api_keys(usage);

-- Update existing rows to have default values
UPDATE api_keys 
SET usage = 0 WHERE usage IS NULL;

UPDATE api_keys 
SET rate_limit = 100 WHERE rate_limit IS NULL;

-- Add comment to columns for documentation
COMMENT ON COLUMN api_keys.usage IS 'Current usage count for rate limiting';
COMMENT ON COLUMN api_keys.rate_limit IS 'Maximum allowed usage before rate limit is hit';
