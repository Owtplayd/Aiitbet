// lib/supabaseClient.ts
import { createClient } from '@supabase/supabase-js';

// Get these from your Supabase project settings
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Create and export the Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// URL https://lvswuxffpjihhttwbqbj.supabase.co
// Key sb_publishable_DnJqzkh4wkXmiJ3YRstkvg_rCQZMTez