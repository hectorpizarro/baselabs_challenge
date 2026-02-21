import { createClient } from "@supabase/supabase-js";
import "dotenv/config";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

// Singleton created once when the app starts.
// Used for Supabase authentication.
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export { supabase };
