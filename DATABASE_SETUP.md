# Database Setup Guide

This guide will help you set up the Supabase database for Arris Schools.

## Prerequisites

- Supabase account and project created
- Project URL: `https://lityesrqejhllhamrllk.supabase.co`
- Anon Key configured in the application

## Database Schema

The application uses two main tables:

### 1. Users Table
Stores basic user authentication and profile information.

### 2. Student Profiles Table
Stores detailed student registration and KYC information.

## Setup Instructions

### Option 1: Using Supabase Dashboard (Recommended)

1. Go to your Supabase project dashboard: https://lityesrqejhllhamrllk.supabase.co
2. Navigate to the SQL Editor
3. Run the migration files in order:

#### Step 1: Create Users Table
Copy and paste the contents of `supabase/migrations/001_create_users_table.sql` into the SQL Editor and execute.

#### Step 2: Create Student Profiles Table
Copy and paste the contents of `supabase/migrations/002_create_student_profiles_table.sql` into the SQL Editor and execute.

### Option 2: Using Supabase CLI

If you have Supabase CLI installed:

```bash
# Login to Supabase
supabase login

# Link your project
supabase link --project-ref lityesrqejhllhamrllk

# Run migrations
supabase db push
```

## Database Tables Overview

### users
- `id` (UUID, Primary Key) - References auth.users
- `email` (TEXT, Unique)
- `first_name` (TEXT)
- `last_name` (TEXT)
- `phone` (TEXT)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### student_profiles
- `id` (UUID, Primary Key)
- `user_id` (UUID, Foreign Key to users)
- `student_name` (TEXT)
- `date_of_birth` (DATE)
- `gender` (TEXT) - 'male' or 'female'
- `nationality` (TEXT)
- `address` (TEXT)
- `city` (TEXT)
- `state` (TEXT)
- `zip_code` (TEXT)
- `guardian_name` (TEXT)
- `guardian_relation` (TEXT) - 'father', 'mother', 'guardian', 'other'
- `guardian_email` (TEXT)
- `guardian_phone` (TEXT)
- `emergency_contact` (TEXT)
- `emergency_phone` (TEXT)
- `medical_conditions` (TEXT, Optional)
- `previous_school` (TEXT, Optional)
- `grade_level` (TEXT)
- `islamic_knowledge` (TEXT) - 'beginner', 'intermediate', 'advanced'
- `quran_memorization` (TEXT) - 'none', 'juz1-5', 'juz6-15', 'juz16-25', 'hafiz'
- `status` (TEXT) - 'pending', 'approved', 'rejected'
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

## Row Level Security (RLS)

Both tables have RLS enabled with the following policies:

### Users Table
- Users can view their own profile
- Users can update their own profile

### Student Profiles Table
- Users can view their own student profile
- Users can insert their own student profile
- Users can update their own student profile
- Service role can view all profiles (for admin access)

## Testing the Setup

After running the migrations, you can test the setup by:

1. Starting the application: `npm run dev`
2. Creating a new account via the Sign Up page
3. Logging in with the created account
4. Completing the KYC form

## Verifying Data

To verify data is being stored correctly:

1. Go to Supabase Dashboard
2. Navigate to Table Editor
3. Check the `users` and `student_profiles` tables
4. You should see your test data

## Troubleshooting

### Authentication Issues
- Ensure email confirmation is disabled in Supabase Auth settings for testing
- Check that the Anon key is correctly configured in `src/lib/supabase.ts`

### RLS Policy Issues
- If you can't insert/update data, check RLS policies in the SQL Editor
- Temporarily disable RLS for testing: `ALTER TABLE table_name DISABLE ROW LEVEL SECURITY;`

### Migration Errors
- Ensure migrations are run in order (001 before 002)
- Check for existing tables with the same names
- Review error messages in the SQL Editor

## Next Steps

After successful setup:
1. Test all authentication flows
2. Test KYC form submission
3. Consider adding admin dashboard for viewing all student profiles
4. Set up email notifications for new registrations
5. Add file upload for documents (birth certificate, etc.)

## Support

For issues with Supabase setup, refer to:
- Supabase Documentation: https://supabase.com/docs
- Supabase Discord: https://discord.supabase.com
