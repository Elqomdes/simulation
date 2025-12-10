import { createClient } from '@supabase/supabase-js';

// Supabase bağlantı bilgileri
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl) {
  throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL environment variable');
}

// Supabase client oluştur
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// PostgreSQL direkt bağlantı için (gerekirse)
export const postgresConnectionString = process.env.DATABASE_URL || '';

