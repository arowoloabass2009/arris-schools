import { supabase } from '../lib/supabase'

export const authService = {
  async signUp(email: string, password: string, firstName: string, lastName: string, phone: string) {
    try {
      // Sign up the user with metadata
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            first_name: firstName,
            last_name: lastName,
            phone: phone
          }
        }
      })

      if (authError) {
        console.error('Auth error:', authError)
        throw authError
      }

      // The database trigger will automatically create the user record
      // But we'll verify it was created
      if (authData.user) {
        // Wait a moment for the trigger to complete
        await new Promise(resolve => setTimeout(resolve, 500))
        
        // Verify the user record was created
        const { data: userData, error: userError } = await supabase
          .from('users')
          .select('*')
          .eq('id', authData.user.id)
          .single()

        if (userError && userError.code !== 'PGRST116') {
          console.error('User verification error:', userError)
          // User record doesn't exist, try to create it manually
          const { error: insertError } = await supabase
            .from('users')
            .insert([
              {
                id: authData.user.id,
                email: email,
                first_name: firstName,
                last_name: lastName,
                phone: phone
              }
            ])

          if (insertError) {
            console.error('Manual insert error:', insertError)
            throw new Error('Failed to create user profile. Please contact support.')
          }
        }
      }

      return { data: authData, error: null }
    } catch (error: any) {
      console.error('Sign up error:', error)
      return { 
        data: null, 
        error: {
          message: error.message || 'An error occurred during sign up',
          details: error
        }
      }
    }
  },

  async signIn(email: string, password: string) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) throw error

      return { data, error: null }
    } catch (error) {
      console.error('Sign in error:', error)
      return { data: null, error }
    }
  },

  async signOut() {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      return { error: null }
    } catch (error) {
      console.error('Sign out error:', error)
      return { error }
    }
  },

  async getCurrentUser() {
    try {
      const { data: { user }, error } = await supabase.auth.getUser()
      if (error) throw error
      return { user, error: null }
    } catch (error) {
      console.error('Get user error:', error)
      return { user: null, error }
    }
  },

  async resetPassword(email: string) {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email)
      if (error) throw error
      return { error: null }
    } catch (error) {
      console.error('Reset password error:', error)
      return { error }
    }
  }
}
