# Arris Schools - Islamic Education Web Application

A professional web application for Arris Schools, a Muslim faith-based educational institution.

## Features

- **Splash Page**: Beautiful animated landing page with Islamic branding
- **Login Page**: Secure authentication interface with Supabase Auth
- **Sign Up Page**: Comprehensive registration form with database integration
- **KYC Page**: Multi-step student registration with personal, guardian, and academic information
- **Database Integration**: Full Supabase backend with authentication and data persistence
- **Row Level Security**: Secure data access with RLS policies
- **Automatic User Profile Creation**: Database trigger ensures user profiles are created on signup

## 🚨 Important: Signup Fix Required

Before testing signup functionality, you must apply a database fix. This takes 5 minutes.

**Quick Fix**: See `START_HERE.md` for immediate fix instructions.

**What's the issue?**: Users were being created in the authentication table but not in the users table, causing signup errors.

**The fix**: Run `quick_fix.sql` in your Supabase SQL Editor to add the necessary trigger and policies.

For detailed information, see:
- `START_HERE.md` - Quick 5-minute fix
- `SIGNUP_FIX_SUMMARY.md` - Overview of the issue
- `SIGNUP_FIX_INDEX.md` - Complete documentation index

## Tech Stack

- **React 18** - Modern UI library
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool
- **React Router** - Client-side routing
- **Supabase** - Backend as a Service (Authentication & Database)
- **PostgreSQL** - Relational database (via Supabase)
- **CSS3** - Custom styling with animations

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd arris-schools
```

2. Install dependencies:
```bash
npm install
```

3. Set up the database:
   - Follow the instructions in `DATABASE_SETUP.md` to create the database tables
   - **IMPORTANT**: Run `quick_fix.sql` in Supabase SQL Editor to fix signup issue
   - See `FIX_SIGNUP_ISSUE.md` for detailed explanation
   - The Supabase configuration is already set up in `src/lib/supabase.ts`

4. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
arris-schools/
├── src/
│   ├── lib/
│   │   └── supabase.ts          # Supabase client configuration
│   ├── services/
│   │   ├── authService.ts       # Authentication service
│   │   └── studentService.ts    # Student profile service
│   ├── types/
│   │   └── database.types.ts    # TypeScript types for database
│   ├── pages/
│   │   ├── SplashPage.tsx
│   │   ├── SplashPage.css
│   │   ├── LoginPage.tsx
│   │   ├── LoginPage.css
│   │   ├── SignUpPage.tsx
│   │   ├── SignUpPage.css
│   │   ├── KYCPage.tsx
│   │   └── KYCPage.css
│   ├── App.tsx
│   ├── App.css
│   ├── main.tsx
│   └── index.css
├── supabase/
│   └── migrations/
│       ├── 001_create_users_table.sql
│       └── 002_create_student_profiles_table.sql
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── DATABASE_SETUP.md
└── README.md
```

## Design Features

- Islamic-themed color palette (Green and Gold)
- Responsive design for all screen sizes
- Smooth animations and transitions
- Professional form validation
- Multi-step registration process
- Accessibility-friendly components

## Color Scheme

- Primary: #1a5f3f (Islamic Green)
- Secondary: #d4af37 (Gold)
- Accent: #8b4513 (Brown)

## Routes

- `/` - Splash Page (auto-redirects to login after 3 seconds)
- `/login` - Login Page (authenticates with Supabase)
- `/signup` - Sign Up Page (creates user account in Supabase)
- `/kyc` - KYC Registration Page (saves student profile to database)

## Database Features

- User authentication with Supabase Auth
- Secure data storage with PostgreSQL
- Row Level Security (RLS) policies
- Automatic timestamp management
- Foreign key relationships
- Data validation with CHECK constraints

## API Services

### Authentication Service (`authService`)
- `signUp()` - Create new user account
- `signIn()` - Authenticate user
- `signOut()` - Log out user
- `getCurrentUser()` - Get authenticated user
- `resetPassword()` - Password reset functionality

### Student Service (`studentService`)
- `createStudentProfile()` - Create student KYC profile
- `getStudentProfile()` - Retrieve student profile
- `updateStudentProfile()` - Update student information
- `getAllStudentProfiles()` - Admin function to view all profiles

## License

Private - Arris Schools © 2026



This is to test if my push really works.