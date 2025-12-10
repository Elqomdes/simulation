# Vercel Deployment Rehberi

## Gerekli Environment Variables

Vercel Dashboard'da aşağıdaki environment variables'ları ekleyin:

### Supabase Configuration
```
NEXT_PUBLIC_SUPABASE_URL=https://bywhwigyhwtxwwoyuhtw.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### PostgreSQL Connection (Optional)
```
DATABASE_URL=postgresql://postgres:password@db.bywhwigyhwtxwwoyuhtw.supabase.co:5432/postgres
```

## Deployment Adımları

1. **GitHub Repository'yi Bağlayın**
   - Vercel Dashboard'a gidin
   - "New Project" seçin
   - GitHub repository'nizi seçin: `Elqomdes/simulation`

2. **Environment Variables Ekleyin**
   - Project Settings > Environment Variables
   - Yukarıdaki değişkenleri ekleyin
   - Production, Preview ve Development için ayrı ayrı ekleyin

3. **Build Settings**
   - Framework Preset: Next.js (otomatik algılanır)
   - Build Command: `npm run build` (varsayılan)
   - Output Directory: `.next` (varsayılan)
   - Install Command: `npm install` (varsayılan)

4. **Deploy**
   - "Deploy" butonuna tıklayın
   - Build tamamlandıktan sonra site hazır olacak

## Önemli Notlar

- ✅ Tüm ESLint hataları düzeltildi
- ✅ Build başarıyla tamamlanıyor
- ✅ Environment variables güvenli şekilde yönetiliyor
- ✅ Supabase bağlantısı environment variables üzerinden yapılıyor

## Sorun Giderme

### Build Hatası Alıyorsanız
1. Environment variables'ların doğru eklendiğinden emin olun
2. Supabase API key'inin geçerli olduğunu kontrol edin
3. Build loglarını kontrol edin

### Supabase Bağlantı Hatası
1. `NEXT_PUBLIC_SUPABASE_URL` doğru mu kontrol edin
2. `NEXT_PUBLIC_SUPABASE_ANON_KEY` doğru mu kontrol edin
3. Supabase Dashboard'da API ayarlarını kontrol edin

