// js/auth.js
import { supabase } from 'supabase.js'

// Login function
export async function login(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  })
  return { data, error }
}

// Logout
export async function logout() {
  const { error } = await supabase.auth.signOut()
  return { error }
}

// Get current session
export async function getSession() {
  const { data: { session }, error } = await supabase.auth.getSession()
  return { session, error }
}

// Redirect if not authenticated (call on each protected page)
export async function requireAuth() {
  const { session } = await getSession()
  if (!session) {
    window.location.href = 'login.html'
  }
}