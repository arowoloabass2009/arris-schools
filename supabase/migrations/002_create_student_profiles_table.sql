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

-- Enable Row Level Security
ALTER TABLE public.student_profiles ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own student profile"
    ON public.student_profiles
    FOR SELECT
    USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own student profile"
    ON public.student_profiles
    FOR INSERT
    WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own student profile"
    ON public.student_profiles
    FOR UPDATE
    USING (auth.uid() = user_id);

-- Admin can view all profiles (you can create admin role later)
CREATE POLICY "Service role can view all profiles"
    ON public.student_profiles
    FOR SELECT
    USING (true);

-- Create updated_at trigger
CREATE TRIGGER set_student_profiles_updated_at
    BEFORE UPDATE ON public.student_profiles
    FOR EACH ROW
    EXECUTE FUNCTION public.handle_updated_at();

-- Create indexes
CREATE INDEX idx_student_profiles_user_id ON public.student_profiles(user_id);
CREATE INDEX idx_student_profiles_status ON public.student_profiles(status);
CREATE INDEX idx_student_profiles_grade_level ON public.student_profiles(grade_level);
CREATE INDEX idx_student_profiles_created_at ON public.student_profiles(created_at DESC);
