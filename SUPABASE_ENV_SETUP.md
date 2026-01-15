# Supabase Environment Variables Setup

This guide will help you set up the required Supabase environment variables for your application.

## Step 1: Get Your Supabase Credentials

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Sign in or create an account
3. Select your project (or create a new one)
4. Navigate to **Settings** → **API**

## Step 2: Copy the Required Values

You'll need these three values from the API settings page:

### 1. Project URL
- **Variable Name**: `NEXT_PUBLIC_SUPABASE_URL`
- **Location**: Under "Project URL"
- **Example**: `https://abcdefghijklmnop.supabase.co`

### 2. Anon/Public Key
- **Variable Name**: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **Location**: Under "Project API keys" → "anon" or "public"
- **Example**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

### 3. Service Role Key (Recommended)
- **Variable Name**: `SUPABASE_SERVICE_ROLE_KEY`
- **Location**: Under "Project API keys" → "service_role"
- **Example**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
- **⚠️ Important**: Keep this secret! Never commit it to git.

## Step 3: Add to .env.local

1. Open or create `.env.local` file in your project root
2. Add the following lines:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

### Example .env.local:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTY0MDAwMDAwMCwiZXhwIjoxOTU1NTc2MDAwfQ.example
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoic2VydmljZV9yb2xlIiwiaWF0IjoxNjQwMDAwMDAwLCJlehwIjoxOTU1NTc2MDAwfQ.example
```

## Step 4: Restart Your Development Server

After adding the environment variables:

1. **Stop** your current dev server (Ctrl+C)
2. **Restart** it:
   ```bash
   npm run dev
   ```

⚠️ **Important**: Next.js only reads `.env.local` on server start, so you must restart after adding/changing environment variables.

## Step 5: Verify Setup

If everything is set up correctly, your server should start without errors. If you see errors:

1. Check that `.env.local` is in the project root (same folder as `package.json`)
2. Verify there are no typos in variable names
3. Make sure there are no spaces around the `=` sign
4. Ensure values are not wrapped in quotes (unless they contain spaces)
5. Restart your dev server

## Troubleshooting

### Error: "Missing NEXT_PUBLIC_SUPABASE_URL"

**Solution**: 
- Make sure you've added `NEXT_PUBLIC_SUPABASE_URL` to `.env.local`
- Restart your dev server
- Check that the file is named exactly `.env.local` (not `.env.local.txt`)

### Error: "Missing Supabase key"

**Solution**:
- Add either `SUPABASE_SERVICE_ROLE_KEY` or `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local`
- `SUPABASE_SERVICE_ROLE_KEY` is recommended for server-side operations
- Restart your dev server

### Environment Variables Not Loading

**Common Issues**:
1. File is in wrong location - should be in project root
2. File has wrong name - must be exactly `.env.local`
3. Server wasn't restarted after adding variables
4. Variables have typos or extra spaces

### How to Check Your Variables Are Loaded

You can temporarily add this to see if variables are loaded (remove after testing):

```javascript
// In any server-side file
console.log("Supabase URL:", process.env.NEXT_PUBLIC_SUPABASE_URL ? "✅ Set" : "❌ Missing");
console.log("Supabase Key:", process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? "✅ Set" : "❌ Missing");
```

## Security Notes

- ✅ `.env.local` is already in `.gitignore` - your secrets are safe
- ⚠️ Never commit `.env.local` to git
- ⚠️ Never share your `SUPABASE_SERVICE_ROLE_KEY` publicly
- ✅ `NEXT_PUBLIC_*` variables are safe to expose (they're public by design)
- ⚠️ `SUPABASE_SERVICE_ROLE_KEY` bypasses Row Level Security - keep it secret!

## Next Steps

After setting up environment variables:

1. ✅ Run the database migration: `lib/schema-update.sql` in Supabase SQL Editor
2. ✅ Test your API endpoints using Postman (see `API_ENDPOINTS.md`)
3. ✅ Verify CRUD operations work in the dashboard

## Quick Reference

| Variable | Required | Public | Purpose |
|----------|----------|--------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | ✅ Yes | ✅ Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ⚠️ Optional* | ✅ Yes | Public API key |
| `SUPABASE_SERVICE_ROLE_KEY` | ⚠️ Optional* | ❌ No | Server-side operations |

*At least one key is required (`SUPABASE_SERVICE_ROLE_KEY` is recommended)
