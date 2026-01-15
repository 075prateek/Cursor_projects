# Troubleshooting Database Connection Issues

## Error: `getaddrinfo ENOTFOUND db.xxxxx.supabase.co`

This error means your computer cannot resolve the Supabase hostname. Here's how to fix it:

### Solution 1: Use Connection Pooler (Recommended)

Supabase provides two types of connection strings. **Use the Connection Pooler** instead of Direct Connection:

1. Go to your Supabase Dashboard
2. Navigate to **Settings** → **Database**
3. Scroll to **Connection string** section
4. Select **Connection pooling** tab (not "Direct connection")
5. Choose **Transaction mode** (recommended for Next.js)
6. Copy the connection string - it should look like:
   ```
   postgresql://postgres.[PROJECT_REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres
   ```
7. Update your `.env.local` file with this connection string

### Solution 2: Check Your Supabase Project Status

1. Go to your Supabase Dashboard
2. Check if your project is **Active** (not paused)
3. If paused, click **Restore** to activate it
4. Free tier projects pause after 1 week of inactivity

### Solution 3: Verify Connection String Format

Your `.env.local` should look like this:

```env
DATABASE_URL=postgresql://postgres.[PROJECT_REF]:[YOUR_PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres
```

**Important:**
- Replace `[PROJECT_REF]` with your actual project reference
- Replace `[YOUR_PASSWORD]` with your database password
- Replace `[REGION]` with your region (e.g., `us-east-1`, `eu-west-1`)

### Solution 4: Get Fresh Connection String

1. Go to Supabase Dashboard → **Settings** → **Database**
2. Click **Reset database password** if needed
3. Copy a fresh connection string
4. Update `.env.local`
5. **Restart your Next.js dev server** (important!)

### Solution 5: Check Network/Firewall

- Make sure you're connected to the internet
- Check if your firewall is blocking the connection
- Try accessing Supabase dashboard in your browser to verify connectivity

### Solution 6: Verify Environment Variable is Loaded

1. Make sure `.env.local` is in your project root (same folder as `package.json`)
2. Restart your dev server after changing `.env.local`
3. Check that the file doesn't have extra quotes or spaces:
   ```env
   # ✅ Correct
   DATABASE_URL=postgresql://postgres.xxx:password@host:6543/postgres
   
   # ❌ Wrong (with quotes)
   DATABASE_URL="postgresql://postgres.xxx:password@host:6543/postgres"
   ```

## Quick Test

After updating your connection string:

1. Stop your dev server (Ctrl+C)
2. Make sure `.env.local` has the correct `DATABASE_URL`
3. Start dev server again: `npm run dev`
4. Try accessing `/dashboards` page

## Error: `password authentication failed for user "postgres"`

This error means your connection string has the wrong password. Here's how to fix it:

### Solution: Get the Correct Password from Supabase

1. Go to your Supabase Dashboard
2. Navigate to **Settings** → **Database**
3. Scroll down to find your **Database password**
4. You have two options:

   **Option A: Use the connection string with password shown**
   - In the **Connection string** section, click the **eye icon** 👁️ to reveal the password
   - Copy the entire connection string (it will include the correct password)
   - Update your `.env.local` file

   **Option B: Reset and get a new password**
   - Click **Reset database password** button
   - Copy the new password that appears
   - Go to **Connection string** section
   - Select **Connection pooling** → **Transaction mode**
   - Copy the connection string (it will have the new password)
   - Update your `.env.local` file

5. **Important**: Make sure you copy the ENTIRE connection string from Supabase, don't manually replace just the password part
6. Restart your dev server after updating `.env.local`

### Common Mistakes

- ❌ Using an old/incorrect password
- ❌ Manually typing the password (use copy-paste from Supabase)
- ❌ Using URL-encoded characters incorrectly (special characters in password need encoding)
- ❌ Not restarting the dev server after changing `.env.local`

### Verify Your Connection String

Your connection string should look exactly like this (with your actual values):
```
postgresql://postgres.[PROJECT_REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres
```

The password in the connection string should match what Supabase shows you.

## Still Not Working?

1. Double-check your Supabase project is active
2. Verify the connection string in Supabase dashboard matches your `.env.local`
3. Try the **Session mode** connection pooler instead of Transaction mode
4. Check Supabase status page: https://status.supabase.com
5. Make sure you're using the connection string from Supabase (don't manually construct it)
