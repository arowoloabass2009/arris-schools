import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://lityesrqejhllhamrllk.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxpdHllc3JxZWpobGxoYW1ybGxrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI4NjA2MTIsImV4cCI6MjA4ODQzNjYxMn0.ZD0ABz2GzyyV5CmNOfsujZa8kexHAGBNX2f4Xmv2l9U'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
