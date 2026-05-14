# Quick Start Guide

Follow these steps to get Arris Schools up and running quickly.

## Step 1: Install Dependencies

```bash
cd arris-schools
npm install
```

## Step 2: Set Up Database

### Using Supabase Dashboard (Easiest Method)

1. Open your Supabase project: https://supabase.com/dashboard/project/lityesrqejhllhamrllk

2. Go to **SQL Editor** (left sidebar)

3. Click **New Query**

4. Copy and paste the following SQL (Users Table):

```sql
-- Create users table
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own profile"
    ON public.users FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
    ON public.users FOR UPDATE USING (auth.uid() = id);

CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc', NOW());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_updated_at
    BEFORE UPDATE ON public.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE INDEX idx_users_email ON public.users(email);
```

5. Click **Run** (or press Ctrl+Enter)

6. Create a **New Query** again and paste the following SQL (Student Profiles Table):

```sql
-- Create student_profiles table
CREATE TABLE IF NOT EXISTS public.student_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    student_name TEXT NOT NULL,
    date_of_birth DATE NOT NULL,
    gender TEXT NOT NULL CHECK (gender IN ('male', 'female')),
    nationality TEXT NOT NULL,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    zip_code TEXT NOT NULL,
    guardian_name TEXT NOT NULL,
    guardian_relation TEXT NOT NULL CHECK (guardian_relation IN ('father', 'mother', 'guardian', 'other')),
    guardian_email TEXT NOT NULL,
    guardian_phone TEXT NOT NULL,
    emergency_contact TEXT NOT NULL,
    emergency_phone TEXT NOT NULL,
    medical_conditions TEXT,
    previous_school TEXT,
    grade_level TEXT NOT NULL,
    islamic_knowledge TEXT NOT NULL CHECK (islamic_knowledge IN ('beginner', 'intermediate', 'advanced')),
    quran_memorization TEXT NOT NULL CHECK (quran_memorization IN ('none', 'juz1-5', 'juz6-15', 'juz16-25', 'hafiz')),
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

ALTER TABLE public.student_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own student profile"
    ON public.student_profiles FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own student profile"
    ON public.student_profiles FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own student profile"
    ON public.student_profiles FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Service role can view all profiles"
    ON public.student_profiles FOR SELECT USING (true);

CREATE TRIGGER set_student_profiles_updated_at
    BEFORE UPDATE ON public.student_profiles
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE INDEX idx_student_profiles_user_id ON public.student_profiles(user_id);
CREATE INDEX idx_student_profiles_status ON public.student_profiles(status);
CREATE INDEX idx_student_profiles_grade_level ON public.student_profiles(grade_level);
CREATE INDEX idx_student_profiles_created_at ON public.student_profiles(created_at DESC);
```

7. Click **Run** (or press Ctrl+Enter)

## Step 3: Configure Email Settings (Optional for Testing)

For testing purposes, disable email confirmation:

1. Go to **Authentication** → **Providers** → **Email**
2. Disable **Confirm email**
3. Click **Save**

## Step 4: Start the Application

```bash
npm run dev
```

The app will open at: http://localhost:5173

## Step 5: Test the Application

1. **Splash Page** - Will auto-redirect after 3 seconds
2. **Sign Up** - Create a new account
3. **Login** - Sign in with your credentials
4. **KYC Form** - Complete the student registration

## Verify Data in Supabase

1. Go to **Table Editor** in Supabase Dashboard
2. Check the `users` table - you should see your account
3. Check the `student_profiles` table - you should see your KYC submission

## Troubleshooting

### "User already registered" error
- The email is already in use. Try a different email or check the `auth.users` table

### "Failed to submit application"
- Check browser console for errors
- Verify both SQL migrations ran successfully
- Check RLS policies are enabled

### Can't see data in tables
- Verify you're logged in to Supabase Dashboard
- Check the correct project is selected
- Ensure RLS policies allow viewing your own data

## Next Steps

- Add admin dashboard to view all student applications
- Implement email notifications
- Add document upload functionality
- Create approval workflow for applications

## Support

For detailed documentation, see:
- `README.md` - Full project documentation
- `DATABASE_SETUP.md` - Detailed database setup guide
