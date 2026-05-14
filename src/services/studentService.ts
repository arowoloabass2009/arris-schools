import { supabase } from '../lib/supabase'
import { StudentProfile } from '../types/database.types'

export const studentService = {
  async createStudentProfile(profileData: Omit<StudentProfile, 'id' | 'created_at' | 'updated_at' | 'status'>) {
    try {
      const { data, error } = await supabase
        .from('student_profiles')
        .insert([
          {
            ...profileData,
            status: 'pending'
          }
        ])
        .select()
        .single()

      if (error) throw error

      return { data, error: null }
    } catch (error) {
      console.error('Create student profile error:', error)
      return { data: null, error }
    }
  },

  async getStudentProfile(userId: string) {
    try {
      const { data, error } = await supabase
        .from('student_profiles')
        .select('*')
        .eq('user_id', userId)
        .single()

      if (error) throw error

      return { data, error: null }
    } catch (error) {
      console.error('Get student profile error:', error)
      return { data: null, error }
    }
  },

  async updateStudentProfile(id: string, updates: Partial<StudentProfile>) {
    try {
      const { data, error } = await supabase
        .from('student_profiles')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error

      return { data, error: null }
    } catch (error) {
      console.error('Update student profile error:', error)
      return { data: null, error }
    }
  },

  async getAllStudentProfiles() {
    try {
      const { data, error } = await supabase
        .from('student_profiles')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      return { data, error: null }
    } catch (error) {
      console.error('Get all student profiles error:', error)
      return { data: null, error }
    }
  }
}
