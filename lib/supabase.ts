import { createClient } from '@supabase/supabase-js';

// Supabase bağlantı bilgileri
// PostgreSQL bağlantı string'inden URL çıkarıyoruz
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://bywhwigyhwtxwwoyuhtw.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Supabase client oluştur
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// PostgreSQL direkt bağlantı için (gerekirse)
export const postgresConnectionString = process.env.DATABASE_URL || 
  'postgresql://postgres:M.emre9638*@db.bywhwigyhwtxwwoyuhtw.supabase.co:5432/postgres';

