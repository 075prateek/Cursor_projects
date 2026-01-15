# Supabase Database Setup Guide

## Step 1: Get Your Supabase Connection String

1. Go to [Supabase](https://supabase.com) and sign in
2. Create a new project or select an existing one
3. Go to **Settings** → **Database**
4. Find the **Connection string** section
5. **IMPORTANT**: Click on the **"Connection pooling"** tab (NOT "Direct connection")
6. Select **"Transaction"** mode (recommended for Next.js)
7. Copy the **URI** connection string - it should look like:
   ```
   postgresql://postgres.xxxxx:password@aws-0-us-east-1.pooler.supabase.com:6543/postgres
   ```
   Note: The port should be **6543** (pooler) not **5432** (direct connection)

## Step 2: Set Up Environment Variables

1. Create a `.env.local` file in your project root (copy from `env.local.template`)
2. Paste your Supabase connection string:
   ```env
   DATABASE_URL=postgresql://postgres.xxxxx:password@aws-0-us-east-1.pooler.supabase.com:6543/postgres
   ```

## Step 3: Create the Database Table

1. Go to your Supabase project dashboard
2. Click on **SQL Editor** in the left sidebar
3. Click **New Query**
4. Copy and paste the entire contents of `lib/schema.sql`
5. Click **Run** to execute the SQL
6. You should see "Success. No rows returned" - this means the table was created!

## Step 4: Install Dependencies

Make sure you have the PostgreSQL package installed:
```bash
npm install pg
```

## Step 5: Test the Connection

1. Start your Next.js development server:
   ```bash
   npm run dev
   ```
2. Navigate to `http://localhost:3000/dashboards`
3. Try creating an API key - it should save to your Supabase database!

## Troubleshooting

### Connection Issues
- Make sure your `.env.local` file is in the project root
- Restart your dev server after changing `.env.local`
- Check that your Supabase connection string is correct
- Verify your Supabase project is active (not paused)

### Database Errors
- Make sure you ran the SQL schema in Supabase SQL Editor
- Check that the table `api_keys` exists in your database
- Verify your database user has proper permissions

### API Route Errors
- Check the browser console for error messages
- Check the terminal/console where `npm run dev` is running
- Verify the API routes are accessible at `/api/api-keys`

## Database Schema

The `api_keys` table has the following structure:
- `id` (VARCHAR) - Primary key
- `name` (VARCHAR) - API key name
- `description` (TEXT) - Optional description
- `key_value` (TEXT) - The actual API key
- `created_at` (TIMESTAMP) - Creation timestamp
- `updated_at` (TIMESTAMP) - Last update timestamp

## Next Steps

Once everything is working:
- Your API keys are now persisted in Supabase!
- Data will persist across page refreshes
- You can view your data in Supabase dashboard under **Table Editor**
