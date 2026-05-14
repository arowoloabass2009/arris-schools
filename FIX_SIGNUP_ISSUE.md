# Fix for Signup Issue - User Record Not Created

## Problem
When users sign up, a record is created in the authentication table but not in the users table, causing signup to fail.

## Root Cause
The `users` table has Row Level Security (RLS) enabled but was missing the INSERT policy, preventing the application from creating user records.

## Solution Applied

### 1. Updated RLS Policies (Migration 001)
Added INSERT policy to allow users to create their own profile:

```sql
CREATE POLICY "Users can insert their own profile"
    ON public.users
    FOR INSERT
    WITH CHECK (auth.uid() = id);
```

### 2. Created Database Trigger (Migration 003)
Added an automatic trigger that creates a user record whenever someone signs up:

```sql
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.users (id, email, first_name, last_name, phone)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'first_name', ''),
        COALESCE(NEW.raw_user_meta_data->>'last_name', ''),
        COALESCE(NEW.raw_user_meta_data->>'phone', '')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_new_user();
```

### 3. Enhanced Error Handling
Updated the signup service to:
- Wait for trigger completion
- Verify user record creation
- Attempt manual insert as fallback
- Provide clear error messages

## How to Apply the Fix

### Option 1: Run Migrations in Supabase Dashboard

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Run the updated migration 001:

```sql
-- Drop existing policies
DROP POLICY IF EXISTS "Users can view their own profile" ON public.users;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.users;

-- Recreate policies with INSERT
CREATE POLICY "Users can view their own profile"
    ON public.users
    FOR SELECT
    USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
    ON public.users
    FOR INSERT
    WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
    ON public.users
    FOR UPDATE
    USING (auth.uid() = id);
```

4. Run migration 003 (create trigger):

```sql
-- Create a function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.users (id, email, first_name, last_name, phone)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'first_name', ''),
        COALESCE(NEW.raw_user_meta_data->>'last_name', ''),
        COALESCE(NEW.raw_user_meta_data->>'phone', '')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_new_user();

-- Grant permissions
GRANT USAGE ON SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO postgres, anon, authenticated, service_role;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO postgres, anon, authenticated, service_role;
```

### Option 2: Use Supabase CLI

If you have Supabase CLI installed:

```bash
cd arris-schools
supabase db reset
```

This will run all migrations in order.

## Testing the Fix

1. Clear any test users from the authentication table
2. Try signing up with a new email
3. Check both tables:
   - Authentication > Users (should have the auth record)
   - Table Editor > users (should have the profile record)
4. Verify the signup completes without errors

## Expected Behavior After Fix

1. User fills out signup form
2. Auth record is created in `auth.users`
3. Database trigger automatically creates record in `public.users`
4. Success message appears: "Account created successfully!"
5. User is redirected to KYC page

## Troubleshooting

### If signup still fails:

1. Check Supabase logs for errors
2. Verify RLS policies are active:
   ```sql
   SELECT * FROM pg_policies WHERE tablename = 'users';
   ```

3. Verify trigger exists:
   ```sql
   SELECT * FROM pg_trigger WHERE tgname = 'on_auth_user_created';
   ```

4. Check permissions:
   ```sql
   SELECT grantee, privilege_type 
   FROM information_schema.role_table_grants 
   WHERE table_name='users';
   ```

### If user record is not created:

1. Check if trigger is firing:
   ```sql
   -- Enable logging
   ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
   ```

2. Manually test the trigger function:
   ```sql
   SELECT public.handle_new_user();
   ```

## Additional Notes

- The trigger uses `SECURITY DEFINER` to bypass RLS when creating records
- User metadata from signup is automatically extracted and stored
- The application has fallback logic to manually create records if trigger fails
- All changes are backward compatible with existing users
