export interface User {
  id: string
  email: string
  first_name: string
  last_name: string
  phone: string
  created_at: string
  updated_at: string
}

export interface StudentProfile {
  id: string
  user_id: string
  student_name: string
  date_of_birth: string
  gender: string
  nationality: string
  address: string
  city: string
  state: string
  zip_code: string
  guardian_name: string
  guardian_relation: string
  guardian_email: string
  guardian_phone: string
  emergency_contact: string
  emergency_phone: string
  medical_conditions?: string
  previous_school?: string
  grade_level: string
  islamic_knowledge: string
  quran_memorization: string
  status: 'pending' | 'approved' | 'rejected'
  created_at: string
  updated_at: string
}

export interface AuthResponse {
  user: User | null
  error: Error | null
}
