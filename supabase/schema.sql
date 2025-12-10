-- Simülasyon sonuçları tablosu
CREATE TABLE IF NOT EXISTS simulation_results (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT,
  questions JSONB NOT NULL,
  config JSONB NOT NULL,
  results JSONB NOT NULL,
  sample_size INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- İndeksler
CREATE INDEX IF NOT EXISTS idx_simulation_results_user_id ON simulation_results(user_id);
CREATE INDEX IF NOT EXISTS idx_simulation_results_created_at ON simulation_results(created_at DESC);

-- RLS (Row Level Security) politikaları (isteğe bağlı)
-- ALTER TABLE simulation_results ENABLE ROW LEVEL SECURITY;

-- Herkes kendi verilerini görebilir (eğer RLS aktifse)
-- CREATE POLICY "Users can view their own results" ON simulation_results
--   FOR SELECT USING (auth.uid()::text = user_id);

-- Herkes kendi verilerini ekleyebilir (eğer RLS aktifse)
-- CREATE POLICY "Users can insert their own results" ON simulation_results
--   FOR INSERT WITH CHECK (auth.uid()::text = user_id);

