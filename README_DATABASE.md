# Supabase Veritabanı Kurulumu

## Bağlantı Bilgileri

PostgreSQL bağlantı string'i:
```
postgresql://postgres:M.emre9638*@db.bywhwigyhwtxwwoyuhtw.supabase.co:5432/postgres
```

Supabase URL:
```
https://bywhwigyhwtxwwoyuhtw.supabase.co
```

## Kurulum Adımları

### 1. Supabase Dashboard'dan API Key Alın

1. [Supabase Dashboard](https://app.supabase.com) adresine gidin
2. Projenizi seçin
3. Settings > API bölümüne gidin
4. `anon` public key'i kopyalayın
5. `.env.local` dosyasına ekleyin:
   ```
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
   ```

### 2. Veritabanı Tablosunu Oluşturun

Supabase SQL Editor'da `supabase/schema.sql` dosyasındaki SQL'i çalıştırın:

```sql
CREATE TABLE IF NOT EXISTS simulation_results (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT,
  questions JSONB NOT NULL,
  config JSONB NOT NULL,
  results JSONB NOT NULL,
  sample_size INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_simulation_results_user_id ON simulation_results(user_id);
CREATE INDEX IF NOT EXISTS idx_simulation_results_created_at ON simulation_results(created_at DESC);
```

### 3. Kullanım

```typescript
import { saveSimulationResult, getSimulationResults } from '@/lib/database';

// Simülasyon sonucunu kaydet
const result = await saveSimulationResult({
  questions: [...],
  config: {...},
  results: [...],
  sample_size: 200
});

// Simülasyon sonuçlarını getir
const results = await getSimulationResults();
```

## Güvenlik Notları

- `.env.local` dosyası git'e commit edilmemelidir
- Production'da environment variables kullanın
- RLS (Row Level Security) politikalarını aktifleştirmeyi düşünün

