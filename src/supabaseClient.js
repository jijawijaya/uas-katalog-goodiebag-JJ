import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'TEMPEL_PROJECT_URL_SUPABASE_KAMU';
const supabaseAnonKey = 'TEMPEL_ANON_PUBLIC_KEY_SUPABASE_KAMU';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);