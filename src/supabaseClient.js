import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://corwiqqzozpzsoyaquce.supabase.co/rest/v1/';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);