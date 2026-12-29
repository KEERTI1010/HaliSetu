import { supabase } from './supabase'

export async function testSupabaseConnection(): Promise<void> {
  const { data, error } = await supabase.auth.getSession()

  if (error) {
    console.error('Supabase connection error:', error.message)
    return
  }

  console.log('Supabase client initialized successfully!')
  console.log('Session:', data.session ? 'Active' : 'No active session')
}
