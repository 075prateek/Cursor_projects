# Database Setup Guide

## Files Created

1. **lib/db.js** - Database connection utility
2. **lib/schema.sql** - SQL schema for creating the api_keys table
3. **app/api/api-keys/route.js** - API routes for GET (all) and POST (create)
4. **app/api/api-keys/[id]/route.js** - API routes for GET, PUT, DELETE by ID
5. **.env.example** - Environment variables template

## Next Steps (When Database is Ready)

1. Set up PostgreSQL database (local or cloud)
2. Copy `.env.example` to `.env.local` and fill in database credentials
3. Run the SQL schema from `lib/schema.sql` in your database
4. Install PostgreSQL package: `npm install pg`
5. Implement the code in the created files

## Database Options

- **Local PostgreSQL**: Install PostgreSQL on your machine
- **Supabase**: Free PostgreSQL hosting (recommended for quick start)
- **Neon**: Serverless PostgreSQL
- **Railway**: Easy PostgreSQL deployment
