# Testing Guide for Arris Schools

This guide will help you test all features of the Arris Schools application.

## Prerequisites

1. Database tables created (see QUICK_START.md)
2. Application running (`npm run dev`)
3. Supabase email confirmation disabled (for testing)

## Test Scenarios

### 1. User Registration Flow

#### Test Case 1.1: Successful Sign Up
1. Navigate to http://localhost:5173
2. Wait for splash screen (3 seconds)
3. Click "Create Account" on login page
4. Fill in the form:
   - First Name: Ahmed
   - Last Name: Hassan
   - Email: ahmed.hassan@test.com
   - Phone: +1 (555) 123-4567
   - Password: Test@123456
   - Confirm Password: Test@123456
   - Check "I agree to terms"
5. Click "Create Account"
6. Expected: Success message appears, redirects to KYC page

#### Test Case 1.2: Validation Errors
1. Try to submit with empty fields
2. Expected: Error messages appear for required fields
3. Try mismatched passwords
4. Expected: "Passwords do not match" error
5. Try invalid email format
6. Expected: "Email is invalid" error

#### Test Case 1.3: Duplicate Email
1. Try to register with an existing email
2. Expected: Error message about email already in use

### 2. Login Flow

#### Test Case 2.1: Successful Login
1. Navigate to login page
2. Enter credentials:
   - Email: ahmed.hassan@test.com
   - Password: Test@123456
3. Click "Sign In"
4. Expected: Redirects to KYC page

#### Test Case 2.2: Invalid Credentials
1. Enter wrong password
2. Expected: "Invalid email or password" error
3. Enter non-existent email
4. Expected: "Invalid email or password" error

#### Test Case 2.3: Remember Me
1. Check "Remember me" checkbox
2. Login successfully
3. Close browser and reopen
4. Expected: User remains logged in

### 3. KYC Form Flow

#### Test Case 3.1: Complete KYC Submission
1. Login and navigate to KYC page
2. **Step 1 - Personal Information:**
   - Full Name: Ahmed Hassan
   - Date of Birth: 2010-01-15
   - Gender: Male
   - Nationality: American
   - Address: 123 Main Street
   - City: New York
   - State: NY
   - Zip Code: 10001
3. Click "Next Step"
4. **Step 2 - Guardian Information:**
   - Guardian Full Name: Hassan Ahmed
   - Relationship: Father
   - Guardian Email: hassan@test.com
   - Guardian Phone: +1 (555) 987-6543
   - Emergency Contact: Fatima Ahmed
   - Emergency Phone: +1 (555) 456-7890
   - Medical Conditions: None
5. Click "Next Step"
6. **Step 3 - Academic Information:**
   - Previous School: Lincoln Elementary
   - Grade Level: Grade 5
   - Islamic Knowledge: Intermediate
   -