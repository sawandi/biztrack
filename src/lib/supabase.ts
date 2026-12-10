import { createClient } from "@supabase/supabase-js";

/**
 * Supabase project URL loaded from the environment variables.
 */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;

/**
 * Supabase publishable (legacy anon) key loaded from the environment variables.
 *
 * This key is intended for frontend use. Database access must be protected
 * through properly configured Row Level Security (RLS) policies.
 */
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/**
 * Initializes and exports the Supabase client used throughout the application.
 *
 * Provides access to Supabase services such as authentication and database
 * operations.
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
