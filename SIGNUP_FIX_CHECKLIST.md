# Signup Fix Checklist

Follow these steps to fix the signup issue where users are created in auth but not in the users table.

## Quick Fix Steps

### ✅ Step 1: Open Supabase Dashboard
1. Go to your Supabase project: https://app.supabase.com
2. Select your `arris-schools` project
3. Navigate to **SQL Editor** in the left sidebar

### ✅ Step 2: Run the Fix Script
1. Open the file `quick_fix.sql` in this project
2. Copy all the SQL code
3. Paste it into the Supabase SQL Editor
4. Click **Run** button
5. Wait for success message

### ✅ Step 3: Verify the Fix
Run this query in SQL Editor to verify:

```sql
-- Check policies
SELECT policyname, cmd FROM pg_policies WHERE tablename = 'users';

-- Check trigger
SELECT tgname FROM pg_trigger WHERE tgname = 'on_auth_user_created';
```

You should see:
- 3 policies (SELECT, INSERT, UPDATE)
- 1 trigger (on_auth_user_created)

### ✅ Step 4: Test Signup
1. Clear any test users from Authentication > Users
2. Go to your app: http://localhost:5173
3. Click "Create Account"
4. Fill in the signup form with test data:
   - First Name: Test
   - Last Name: User
   - Email: test@example.com
   - Phone: +1234567890
   - Password: TestPass123
5. Submit the form

### ✅ Step 5: Verify Success
Check both tables in Supabase:

1. **Authentication > Users**
   - Should show the new user with email

2. **Table Editor > users**
   - Should show the same user with profile data
   - Check: id, email, first_name, last_name, phone

## What Was Fixed?

### Problem
- Auth record created ✓
- User profile record NOT created ✗
- Signup returned error ✗

### Solution
1. **Added INSERT Policy**: Allows users to create their own profile
2. **Created Database Trigger**: Automatically creates user record when auth signup happens
3. **Enhanced Error Handling**: Better error messages in the app
4. **Fallback Logic**: Manual insert if trigger fails

## Troubleshooting

### Issue: "permission denied for table users"
**Solution**: Run the GRANT statements in `quick_fix.sql` again

### Issue: Trigger not firing
**Solution**: 
```sql
-- Check if trigger is enabled
SELECT tgname, tgenabled FROM pg_trigger WHERE tgname = 'on_auth_user_created';

-- If disabled, enable it
ALTER TABLE auth.users ENABLE TRIGGER on_auth_user_created;
```

### Issue: User record still not created
**Solution**: Check Supabase logs
1. Go to Logs > Postgres Logs
2. Look for errors related to `handle_new_user`
3. Share the error for further debugging

## Files Modified

- ✅ `supabase/migrations/001_create_users_table.sql` - Added INSERT policy
- ✅ `supabase/migrations/003_create_user_trigger.sql` - New trigger
- ✅ `src/services/authService.ts` - Enhanced error handling
- ✅ `src/pages/SignUpPage.tsx` - Better error messages
- ✅ `src/pages/SignUpPage.css` - Success message styling

## Need Help?

If you're still experiencing issues:
1. Check `FIX_SIGNUP_ISSUE.md` for detailed explanation
2. Review Supabase logs for specific errors
3. Verify your Supabase project has the correct tables
4. Ensure your `.env` file has correct Supabase credentials

## Success Indicators

✓ No errors in browser console
✓ Success message appears: "Account created successfully!"
✓ User redirected to KYC page
✓ User record exists in both auth.users and public.users tables
✓ All user data (name, email, phone) is saved correctly
