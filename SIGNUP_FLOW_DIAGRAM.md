# Signup Flow Diagram

## Before Fix (Broken Flow)

```
┌─────────────────────────────────────────────────────────────┐
│                    USER SIGNUP ATTEMPT                       │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  Frontend: SignUpPage.tsx                                    │
│  User fills form:                                            │
│  - First Name: John                                          │
│  - Last Name: Doe                                            │
│  - Email: john@example.com                                   │
│  - Phone: +1234567890                                        │
│  - Password: ********                                        │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  authService.signUp()                                        │
│  Calls: supabase.auth.signUp()                              │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  Supabase Auth                                               │
│  ✅ Creates record in auth.users                            │
│  {                                                           │
│    id: "uuid-123",                                          │
│    email: "john@example.com",                               │
│    raw_user_meta_data: {                                    │
│      first_name: "John",                                    │
│      last_name: "Doe",                                      │
│      phone: "+1234567890"                                   │
│    }                                                         │
│  }                                                           │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  authService.signUp() continues                              │
│  Tries: supabase.from('users').insert()                     │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  PostgreSQL + RLS                                            │
│  ❌ BLOCKED: No INSERT policy exists                        │
│  Error: "permission denied for table users"                 │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  Frontend: SignUpPage.tsx                                    │
│  ❌ Shows error message                                     │
│  "Sign up failed. Please try again."                        │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  RESULT:                                                     │
│  ✅ auth.users has record                                   │
│  ❌ public.users has NO record                              │
│  ❌ User cannot login (profile missing)                     │
└─────────────────────────────────────────────────────────────┘
```

---

## After Fix (Working Flow)

```
┌─────────────────────────────────────────────────────────────┐
│                    USER SIGNUP ATTEMPT                       │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  Frontend: SignUpPage.tsx                                    │
│  User fills form:                                            │
│  - First Name: John                                          │
│  - Last Name: Doe                                            │
│  - Email: john@example.com                                   │
│  - Phone: +1234567890                                        │
│  - Password: ********                                        │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  authService.signUp()                                        │
│  Calls: supabase.auth.signUp() with metadata                │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  Supabase Auth                                               │
│  ✅ Creates record in auth.users                            │
│  {                                                           │
│    id: "uuid-123",                                          │
│    email: "john@example.com",                               │
│    raw_user_meta_data: {                                    │
│      first_name: "John",                                    │
│      last_name: "Doe",                                      │
│      phone: "+1234567890"                                   │
│    }                                                         │
│  }                                                           │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  🔥 DATABASE TRIGGER FIRES AUTOMATICALLY 🔥                 │
│  Trigger: on_auth_user_created                              │
│  Function: handle_new_user()                                │
│  Runs with SECURITY DEFINER (bypasses RLS)                  │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  PostgreSQL                                                  │
│  ✅ Inserts into public.users                               │
│  {                                                           │
│    id: "uuid-123",                                          │
│    email: "john@example.com",                               │
│    first_name: "John",                                      │
│    last_name: "Doe",                                        │
│    phone: "+1234567890"                                     │
│  }                                                           │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  authService.signUp() continues                              │
│  Waits 500ms for trigger to complete                        │
│  Verifies user record exists                                │
│  ✅ Verification successful                                 │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  Frontend: SignUpPage.tsx                                    │
│  ✅ Shows success message                                   │
│  "Account created successfully! Redirecting to KYC..."      │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  Auto-redirect after 2 seconds                              │
│  navigate('/kyc')                                           │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  RESULT:                                                     │
│  ✅ auth.users has record                                   │
│  ✅ public.users has record                                 │
│  ✅ User can proceed to KYC                                 │
│  ✅ User can login successfully                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Database Trigger Details

### Trigger Creation
```sql
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION handle_new_user();
```

### Trigger Function
```sql
CREATE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    -- Extract metadata and insert into users table
    INSERT INTO public.users (id, email, first_name, last_name, phone)
    VALUES (
        NEW.id,                                          -- Auth user ID
        NEW.email,                                       -- Auth email
        COALESCE(NEW.raw_user_meta_data->>'first_name', ''),  -- From metadata
        COALESCE(NEW.raw_user_meta_data->>'last_name', ''),   -- From metadata
        COALESCE(NEW.raw_user_meta_data->>'phone', '')        -- From metadata
    );
    RETURN NEW;
EXCEPTION
    WHEN OTHERS THEN
        RAISE WARNING 'Failed to create user profile: %', SQLERRM;
        RETURN NEW;  -- Don't fail auth signup if profile creation fails
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

### Key Points

1. **AFTER INSERT**: Trigger fires after auth record is created
2. **FOR EACH ROW**: Runs once per new user
3. **SECURITY DEFINER**: Bypasses RLS policies
4. **COALESCE**: Provides empty string if metadata missing
5. **EXCEPTION**: Logs error but doesn't fail signup
6. **NEW**: Reference to the newly inserted auth record

---

## RLS Policies

### Before Fix
```sql
-- Only SELECT and UPDATE policies existed
✅ SELECT: Users can view their own profile
❌ INSERT: MISSING - Users cannot create profile
✅ UPDATE: Users can update their own profile
```

### After Fix
```sql
-- All three policies exist
✅ SELECT: Users can view their own profile
✅ INSERT: Users can insert their own profile  ← ADDED
✅ UPDATE: Users can update their own profile
```

---

## Data Flow Comparison

### Before Fix
```
auth.users          public.users
┌──────────┐        ┌──────────┐
│ uuid-123 │───X───▶│  EMPTY   │
│ john@... │        │          │
└──────────┘        └──────────┘
    ✅                   ❌
```

### After Fix
```
auth.users          public.users
┌──────────┐        ┌──────────┐
│ uuid-123 │───✓───▶│ uuid-123 │
│ john@... │ TRIGGER│ john@... │
└──────────┘        └──────────┘
    ✅                   ✅
```

---

## Error Handling Flow

```
┌─────────────────────────────────────────┐
│  Trigger Attempts Insert                 │
└─────────────────────────────────────────┘
                 ↓
         ┌───────┴────────┐
         │                │
    ✅ Success       ❌ Error
         │                │
         ↓                ↓
┌─────────────┐  ┌─────────────────┐
│ User record │  │ Log warning     │
│ created     │  │ Return NEW      │
│ Return NEW  │  │ Auth continues  │
└─────────────┘  └─────────────────┘
         │                │
         └────────┬───────┘
                  ↓
┌─────────────────────────────────────────┐
│  authService Verification                │
│  - Wait 500ms                            │
│  - Check if user record exists           │
└─────────────────────────────────────────┘
                  ↓
         ┌────────┴────────┐
         │                 │
    ✅ Found          ❌ Not Found
         │                 │
         ↓                 ↓
┌─────────────┐  ┌──────────────────┐
│ Success!    │  │ Fallback: Manual │
│ Continue    │  │ Insert Attempt   │
└─────────────┘  └──────────────────┘
```

---

## Testing Checklist

### ✅ Verify Trigger Exists
```sql
SELECT tgname, tgenabled 
FROM pg_trigger 
WHERE tgname = 'on_auth_user_created';
```

### ✅ Verify Policies Exist
```sql
SELECT policyname, cmd 
FROM pg_policies 
WHERE tablename = 'users';
```

### ✅ Test Signup
1. Fill signup form
2. Submit
3. Check success message
4. Verify redirect to KYC

### ✅ Verify Data
```sql
-- Both should return the same user
SELECT * FROM auth.users WHERE email = 'test@example.com';
SELECT * FROM public.users WHERE email = 'test@example.com';
```
