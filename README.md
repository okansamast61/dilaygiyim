# D'LAY E-Commerce Platform

Profesyonel, global standartlarda, ölçeklenebilir e-ticaret platformu.

## Teknolojiler

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, Headless UI, Zustand
- **Backend**: Next.js Server Actions + API Routes
- **Veritabanı**: Supabase PostgreSQL
- **Auth**: Supabase Auth
- **Storage**: Supabase Storage
- **Ödeme**: İyzico / PayTR entegrasyonu
- **Email**: Brevo (Sendinblue)

## Özellikler

### Genel
- ✅ Clean Architecture
- ✅ Modüler yapı
- ✅ Production-ready kod
- ✅ SEO uyumlu
- ✅ Responsive tasarım (Mobile-first + Desktop-specific)

### Ürün Yönetimi
- Ürün ve varyant sistemi (Beden/Renk)
- GroupID ile renk varyantları (Trendyol benzeri)
- Fake data desteği (görüntülenme, satış aralığı, yorum sayısı)
- Stok yönetimi
- Ürün galerisi ve video desteği

### Kullanıcı Deneyimi
- Üyeliksiz alışveriş
- Çoklu auth seçenekleri (Email, Google, Facebook, Apple)
- Sepet yönetimi (Local storage sync)
- Favoriler
- Sipariş takibi

### Kampanya Sistemi
- Sepette indirim
- İlk sipariş indirimi
- X al Y bedava
- Çark çevir kazan (gamification)
- Yüzdelik / sabit indirim
- Kampanya öncelik kuralları

### Ödeme ve Kargo
- Çoklu ödeme yöntemi (Kart, Kapıda ödeme, Havale)
- Çoklu kargo firması desteği
- Kargo takip numarası
- Webhook ile sipariş durumu

### Admin Panel
- Rol bazlı yetkilendirme (Admin, Editör, Pazarlama, Depo)
- Ürün ve kategori yönetimi
- Banner yönetimi
- Kampanya yönetimi
- Kargo ve ödeme ayarları

## Kurulum

### 1. Supabase Kurulumu

1. [Supabase](https://supabase.com) hesabı oluşturun
2. Yeni bir proje oluşturun
3. SQL Editor'de `supabase/schema.sql` dosyasını çalıştırın
4. `supabase/rls.sql` dosyasını çalıştırın
5. `supabase/storage.sql` dosyasını çalıştırın

### 2. Environment Variables

`.env.local` dosyası oluşturun:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Payment (İyzico)
IYZICO_API_KEY=your_iyzico_api_key
IYZICO_SECRET_KEY=your_iyzico_secret_key
IYZICO_BASE_URL=https://api.iyzipay.com
IYZICO_TEST_MODE=true

# Email (Brevo)
BREVO_API_KEY=your_brevo_api_key
BREVO_SENDER_EMAIL=noreply@dilay.com
BREVO_SENDER_NAME=D'LAY
```

### 3. Dependencies

```bash
npm install
```

### 4. Development

```bash
npm run dev
```

Uygulama [http://localhost:3000](http://localhost:3000) adresinde çalışacaktır.

## Production Deploy

### Vercel Deploy

1. GitHub repository'nize push edin
2. [Vercel](https://vercel.com) hesabınıza giriş yapın
3. "Import Project" ile repository'nizi import edin
4. Environment variables'ları ekleyin
5. Deploy edin

### Environment Variables (Production)

Production için `.env.local` dosyasındaki değişkenleri Vercel dashboard'una ekleyin:

- `IYZICO_TEST_MODE=false` olarak değiştirin
- `NEXT_PUBLIC_APP_URL` production URL'inizi girin

## Ödeme Test Senaryoları

### İyzico Test Kartları

**Başarılı Ödeme:**
- Kart No: `5528 7900 0000 0006`
- Son Kullanma: `12/25`
- CVV: `123`

**Başarısız Ödeme:**
- Kart No: `5528 7900 0000 0007`

Detaylı test kartları için [İyzico Dokümantasyonu](https://dev.iyzipay.com/tr/api/test-kartlari) sayfasını ziyaret edin.

## Admin Panel Kullanım Rehberi

### Giriş

1. `/auth/login` sayfasından admin hesabıyla giriş yapın
2. Otomatik olarak `/admin` sayfasına yönlendirileceksiniz

### Roller ve Yetkiler

- **Admin**: Tüm yetkilere sahip
- **Editör**: Ürün ve kategori yönetimi
- **Pazarlama**: Kampanya ve banner yönetimi
- **Depo**: Stok güncelleme

### Ürün Ekleme

1. Admin panel → Ürünler → Yeni Ürün
2. Ürün bilgilerini girin
3. Varyantları ekleyin (Beden/Renk)
4. Görselleri yükleyin
5. Kaydet

### Kampanya Oluşturma

1. Admin panel → Kampanyalar → Yeni Kampanya
2. Kampanya tipini seçin
3. Kuralları belirleyin
4. Geçerlilik tarihlerini ayarlayın
5. Öncelik seviyesini belirleyin

## Proje Yapısı

```
├── app/                    # Next.js App Router
│   ├── admin/             # Admin panel sayfaları
│   ├── auth/              # Authentication sayfaları
│   ├── kategori/          # Kategori sayfaları
│   ├── urun/              # Ürün detay sayfaları
│   └── api/               # API routes
├── components/            # React bileşenleri
│   ├── admin/            # Admin bileşenleri
│   ├── cart/             # Sepet bileşenleri
│   ├── layout/           # Layout bileşenleri
│   └── products/         # Ürün bileşenleri
├── lib/                   # Utility fonksiyonları
│   ├── supabase/         # Supabase client'ları
│   ├── payment/          # Ödeme entegrasyonları
│   └── email/            # Email servisleri
├── store/                 # Zustand store'ları
├── types/                 # TypeScript type tanımları
└── supabase/             # Supabase SQL dosyaları
```

## Önemli Notlar

1. **RLS (Row Level Security)**: Tüm tablolarda RLS aktif. Kendi RLS kurallarınızı test edin.
2. **Storage Buckets**: Ürün görselleri için `product-images` bucket'ını kullanın.
3. **Fake Data**: Fake veriler analytics'e dahil edilmemeli.
4. **Test Mode**: Production'da ödeme test modunu kapatmayı unutmayın.

## Destek

Sorularınız için issue açabilir veya dokümantasyonu inceleyebilirsiniz.

## Lisans

Bu proje özel bir projedir.
