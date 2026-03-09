// js/supabase.js
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const supabaseUrl = 'https://zatqwtdfxqnkiomtpdga.supabase.co'
const supabaseAnonKey = 'sb_publishable_5gj6w9X6F7w2rZj8oeTmkA_OLJa98tv'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)