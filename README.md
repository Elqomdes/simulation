# Monte-Carlo Anket Veri Üretim ve Simülasyon Platformu

Akademik araştırmalar için Monte-Carlo tabanlı anket veri üretim ve simülasyon platformu.

## 🚀 Özellikler

- ✅ Manuel anket maddesi tanımlama (Likert 5'li, Likert 3'lü, ikili Evet/Hayır, çok kategorili)
- ✅ Excel formatında ham veri yükleme ve otomatik analiz
- ✅ İki simülasyon modu:
  1. **Ampirik Dağılım Modu**: Yüklenen verinin gerçek dağılımlarını kullanarak simülasyon
  2. **Yönsüz Dağılım Modu**: Eşit olasılıklı, tarafsız simülasyon
- ✅ Örneklem büyüklüğü belirleme (1 - 1,000,000)
- ✅ Eksik veri oranı ekleme
- ✅ Seed değeri ile tekrarlanabilirlik
- ✅ Excel (.xlsx) formatında veri indirme (SPSS, R, Python, STATA uyumlu)
- ✅ Supabase veritabanı entegrasyonu
- ✅ Modern ve responsive tasarım

## 📋 Gereksinimler

- Node.js 18+ 
- npm veya yarn

## 🔧 Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Environment variables oluştur
cp env.local.example .env.local
# .env.local dosyasını düzenleyip Supabase bilgilerinizi ekleyin
```

## 🛠️ Geliştirme

```bash
# Development server'ı başlat
npm run dev
```

Tarayıcıda [http://localhost:3000](http://localhost:3000) adresini açın.

## 🗄️ Veritabanı Kurulumu

```bash
# Veritabanı şemasını oluştur
npm run migrate:db
```

## 📦 Build

```bash
# Production build
npm run build

# Production server'ı başlat
npm start
```

## 🏗️ Proje Yapısı

```
sim-nextjs/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Ana sayfa
│   ├── simulasyon/        # Simülasyon sayfası
│   └── layout.tsx         # Root layout
├── components/            # React bileşenleri
│   ├── FeaturesCarousel.tsx
│   ├── QuestionEditor.tsx
│   ├── DataTable.tsx
│   └── DistributionViewer.tsx
├── lib/                   # Yardımcı fonksiyonlar
│   ├── monteCarlo.ts      # Monte-Carlo simülasyon mantığı
│   ├── excelUtils.ts      # Excel işlemleri
│   ├── database.ts        # Supabase işlemleri
│   └── types.ts           # TypeScript tipleri
├── supabase/              # Veritabanı şemaları
│   └── schema.sql
└── scripts/               # Utility script'leri
    └── migrate-database.ts
```

## 📝 Kullanım

1. **Manuel Tanımlama**: Anket maddelerinizi manuel olarak tanımlayın
2. **Excel Yükleme**: Mevcut anket verilerinizi Excel formatında yükleyin
3. **Simülasyon Ayarları**: Örneklem büyüklüğü, eksik veri oranı ve seed değeri ayarlayın
4. **Simülasyon Çalıştır**: Monte-Carlo simülasyonunu başlatın
5. **Sonuçları İndir**: Üretilen verileri Excel formatında indirin

## 🔐 Güvenlik

- `.env.local` dosyası git'e commit edilmez
- Veritabanı şifreleri environment variables'da saklanır
- Supabase RLS (Row Level Security) politikaları kullanılabilir

## 📄 Lisans

Bu proje özel kullanım içindir.

## 👨‍💻 Geliştirici

Monte-Carlo Anket Veri Simülasyon Platformu

