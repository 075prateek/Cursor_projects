# Migration Guide: Adding User-Scoped API Keys

This guide will help you migrate your existing database to support user-scoped API keys.

## Step 1: Update Database Schema

Run the migration SQL script in your Supabase SQL Editor:

1. Go to your Supabase Dashboard
2. Click on **SQL Editor** in the left sidebar
3. Click **New Query**
4. Copy and paste the contents of `lib/schema-update.sql`
5. Click **Run** to execute the SQL

This will:
- Add `user_id` column to the `api_keys` table
- Create a foreign key constraint linking to the `users` table
- Create an index on `user_id` for faster queries

## Step 2: Update Environment Variables

Add the following to your `.env.local` file:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

### How to Get These Values:

1. Go to your Supabase Dashboard
2. Navigate to **Settings** → **API**
3. Copy the following:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role key** → `SUPABASE_SERVICE_ROLE_KEY` (keep this secret!)

## Step 3: Migrate Existing Data (Optional)

If you have existing API keys without `user_id`, you have a few options:

### Option A: Delete Existing Keys (Recommended for Development)
```sql
DELETE FROM api_keys WHERE user_id IS NULL;
```

### Option B: Assign to a Default User
```sql
-- First, get a user ID
SELECT id FROM users LIMIT 1;

-- Then update (replace 'user-id-here' with actual user ID)
UPDATE api_keys SET user_id = 'user-id-here' WHERE user_id IS NULL;
```

### Option C: Keep Existing Keys (Not Recommended)
Existing keys without `user_id` will not be accessible through the new API endpoints.

## Step 4: Restart Your Development Server

After updating environment variables, restart your Next.js server:

```bash
npm run dev
```

## Step 5: Test the Migration

1. Sign in with Google SSO
2. Try creating a new API key
3. Verify it appears in your dashboard
4. Try updating and deleting the key

## Troubleshooting

### Error: "Missing Supabase environment variables"
- Make sure you've added `NEXT_PUBLIC_SUPABASE_URL` and at least one Supabase key to `.env.local`
- Restart your dev server after adding environment variables

### Error: "Unable to identify user"
- Make sure you're signed in with Google SSO
- Check that your user exists in the `users` table
- Verify the email in your session matches the email in the database

### API Keys Not Showing
- Check that the `user_id` column was added successfully
- Verify your user ID matches the `user_id` in the `api_keys` table
- Check the browser console and server logs for errors

## What Changed?

1. **All CRUD operations are now user-scoped** - Users can only see and manage their own API keys
2. **Supabase client integration** - Using `@supabase/supabase-js` instead of raw PostgreSQL queries
3. **User ID from JWT** - User ID is extracted from the session email via Supabase lookup
4. **REST endpoints require authentication** - All endpoints now require a valid session

## Next Steps

- Consider adding Row Level Security (RLS) policies in Supabase for additional security
- Review and update any client-side code that interacts with API keys
- Test all CRUD operations to ensure they work correctly with the new user-scoped model
