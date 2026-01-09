import { getSupabaseClient } from '@/lib/supabase/client'
import type { UserRole } from '@/lib/types/database'

export interface AuthUser {
  id: string
  email?: string
  role: UserRole
  profileId: string
  name: string
  phone: string
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const supabase = getSupabaseClient()
  
  const { data: { session } } = await supabase.auth.getSession()
  
  if (!session?.user) {
    return null
  }

  // Get user profile
  const { data: profile, error } = await supabase
    .from('profiles')
    .select('id, role, name, phone, email')
    .eq('user_id', session.user.id)
    .single()

  if (error || !profile) {
    return null
  }

  return {
    id: session.user.id,
    email: profile.email || session.user.email,
    role: profile.role,
    profileId: profile.id,
    name: profile.name,
    phone: profile.phone,
  }
}

export async function signOut() {
  const supabase = getSupabaseClient()
  await supabase.auth.signOut()
}

export async function signIn(email: string, password: string) {
  const supabase = getSupabaseClient()
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  
  if (error) {
    throw error
  }
  
  return data
}

