import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'NEXT_PUBLIC_SUPABASE_URL=https://corwiqqzozpzsoyaquce.supabase.co';
const supabaseAnonKey = 'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_Ycb-FExQqvTvygptYQKRLQ_ALn1_sl0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);