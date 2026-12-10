import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

export const isSupabaseConfigured = Boolean(supabaseUrl && publishableKey)
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, publishableKey, {
      auth: {
        autoRefreshToken: true,
        detectSessionInUrl: true,
        persistSession: true,
      },
    })
  : null

export async function fetchProfile(userId) {
  if (!supabase) return { profile: null, error: new Error('Supabase is not configured') }
  const { data, error } = await supabase
    .from('profiles')
    .select('id, role, org_name, location, created_at')
    .eq('id', userId)
    .maybeSingle()

  return { profile: data, error }
}

export async function registerAccount({ email, password, role, orgName, location }) {
  if (!supabase) throw new Error('Supabase is not configured')
  return supabase.auth.signUp({
    email,
    password,
    options: { data: { role, org_name: orgName, location } },
  })
}

export async function loginAccount({ email, password }) {
  if (!supabase) throw new Error('Supabase is not configured')
  return supabase.auth.signInWithPassword({ email, password })
}

export async function logoutAccount() {
  if (!supabase) throw new Error('Supabase is not configured')
  return supabase.auth.signOut()
}
