# D'LAY E-Ticaret - Detaylı Kurulum Rehberi

## 1. SUPABASE KURULUMU

> 📘 **Detaylı Adım Adım Rehber**: Supabase'i hiç bilmiyorsanız, önce **`SUPABASE_KURULUM.md`** dosyasını okuyun! Bu dosya başlangıç seviyesi için çok daha detaylı açıklamalar içerir.

### Hızlı Özet

1. [Supabase.com](https://supabase.com) adresinden hesap oluşturun
2. Yeni proje oluşturun (Name: `dilay-ecommerce`)
3. SQL Editor'da `supabase/schema.sql`, `rls.sql`, `storage.sql` dosyalarını sırayla çalıştırın
4. Settings → API'den Project URL, anon key ve service_role key'i kopyalayın
5. `.env.local` dosyasına bu bilgileri ekleyin
6. Storage bucket'larını kontrol edin (product-images, banners, categories)

**Detaylı adımlar için:** `SUPABASE_KURULUM.md` dosyasına bakın.

## 2. ENVIRONMENT VARIABLES AYARLARI

### Lokal Geliştirme

Proje kök dizininde `.env.local` dosyası oluşturun:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGc... (service_role key)

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=D'LAY
NEXT_PUBLIC_SITE_DESCRIPTION=Plus Size Fashion Store

# Payment Gateway - İyzico (Test)
IYZICO_API_KEY=your_test_api_key
IYZICO_SECRET_KEY=your_test_secret_key
IYZICO_BASE_URL=https://sandbox-api.iyzipay.com
IYZICO_TEST_MODE=true

# Alternative: PayTR (Opsiyonel)
PAYTR_MERCHANT_ID=your_paytr_merchant_id
PAYTR_MERCHANT_KEY=your_paytr_merchant_key
PAYTR_MERCHANT_SALT=your_paytr_merchant_salt
PAYTR_TEST_MODE=true

# Email Service - Brevo (Sendinblue)
BREVO_API_KEY=your_brevo_api_key
BREVO_SENDER_EMAIL=noreply@dilay.com
BREVO_SENDER_NAME=D'LAY

# Shipping Companies (Opsiyonel)
ARAS_API_KEY=your_aras_api_key
YURTICI_API_KEY=your_yurtici_api_key
MNG_API_KEY=your_mng_api_key

# Webhook Configuration
WEBHOOK_SECRET=generate_random_secret_key_here

# Admin Configuration
ADMIN_EMAIL=admin@dilay.com
```

### İyzico Test Hesabı Alma

1. [İyzico Developer Portal](https://dev.iyzipay.com) adresine gidin
2. Test hesabı oluşturun
3. **API Key** ve **Secret Key**'leri alın
4. `.env.local` dosyasına ekleyin

### Brevo (Sendinblue) API Key Alma

1. [Brevo.com](https://www.brevo.com) adresine gidin
2. Ücretsiz hesap oluşturun
3. **Settings** → **API Keys** sayfasına gidin
4. **Generate a new API key** butonuna tıklayın
5. API key'i kopyalayın ve `.env.local` dosyasına ekleyin

## 3. LOCAL ÇALIŞTIRMA

### Adım 1: Dependencies Yükleme

```bash
npm install
```

### Adım 2: Development Server Başlatma

```bash
npm run dev
```

Uygulama [http://localhost:3000](http://localhost:3000) adresinde çalışacaktır.

### Adım 3: İlk Admin Kullanıcısı Oluşturma

1. Tarayıcıda [http://localhost:3000/auth/login](http://localhost:3000/auth/login) adresine gidin
2. "Hesabınız yok mu? Kayıt olun" linkine tıklayın
3. Admin email ile kayıt olun: `admin@dilay.com`
4. Supabase Dashboard → **Authentication** → **Users** sayfasına gidin
5. Oluşturduğunuz kullanıcıyı bulun
6. **Edit** butonuna tıklayın
7. **user_metadata** → **Edit** → Şu JSON'ı ekleyin:
```json
{
  "role": "admin"
}
```

Alternatif olarak SQL ile:
```sql
UPDATE user_profiles 
SET role = 'admin' 
WHERE email = 'admin@dilay.com';
```

## 4. PRODUCTION DEPLOY

### Vercel Deploy

#### Adım 1: GitHub Repository Oluşturma

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/dilay-ecommerce.git
git push -u origin main
```

#### Adım 2: Vercel'e Deploy

1. [Vercel.com](https://vercel.com) adresine gidin
2. GitHub hesabınızla giriş yapın
3. **Add New** → **Project** butonuna tıklayın
4. Repository'nizi seçin
5. **Import** butonuna tıklayın
6. **Environment Variables** bölümüne gidin
7. `.env.local` dosyasındaki tüm değişkenleri ekleyin
8. **Production** için:
   - `IYZICO_TEST_MODE=false` olarak ayarlayın
   - `NEXT_PUBLIC_APP_URL=https://your-domain.com` olarak ayarlayın
9. **Deploy** butonuna tıklayın

### Environment Variables (Production)

Production'da aşağıdaki değişiklikleri yapın:

```env
# Production için değiştirilecekler
IYZICO_BASE_URL=https://api.iyzipay.com (sandbox değil!)
IYZICO_TEST_MODE=false
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

## 5. ÖDEME TEST SENARYOLARI

### İyzico Test Kartları

#### Başarılı Ödeme

- **Kart Numarası**: `5528 7900 0000 0006`
- **Son Kullanma**: `12/25`
- **CVV**: `123`
- **Kart Sahibi**: `Test User`

#### Başarısız Ödeme (Yetersiz Bakiye)

- **Kart Numarası**: `5528 7900 0000 0007`
- **Son Kullanma**: `12/25`
- **CVV**: `123`

#### Başarısız Ödeme (3D Secure Red)

- **Kart Numarası**: `5528 7900 0000 0015`

Detaylı test kartları: [İyzico Test Kartları](https://dev.iyzipay.com/tr/api/test-kartlari)

### Test Senaryoları

1. **Başarılı Ödeme**
   - Sepete ürün ekleyin
   - Ödeme sayfasına gidin
   - Test kartı bilgilerini girin
   - Ödeme başarılı olmalı
   - Sipariş durumu "confirmed" olmalı

2. **Başarısız Ödeme**
   - Yetersiz bakiye kartı ile deneyin
   - Hata mesajı görünmeli
   - Sipariş durumu "pending" kalmalı

3. **Kapıda Ödeme**
   - Ödeme yöntemi olarak "Kapıda Ödeme" seçin
   - Sipariş oluşturulmalı
   - Kargo ücreti eklenmeli

4. **Havale**
   - Ödeme yöntemi olarak "Havale" seçin
   - Havale bilgileri gösterilmeli
   - Sipariş "pending" durumunda kalmalı

## 6. ADMIN PANEL KULLANIM REHBERİ

### Giriş

1. `/auth/login` sayfasına gidin
2. Admin email ve şifre ile giriş yapın
3. Otomatik olarak `/admin` sayfasına yönlendirileceksiniz

### Ürün Ekleme

1. Admin panel → **Ürünler** → **Yeni Ürün**
2. Temel bilgileri girin:
   - Ürün adı
   - Slug (URL-friendly)
   - Kısa açıklama
   - Detaylı açıklama
   - Kategori
   - Ana görsel URL
3. **Varyantlar** bölümüne gidin:
   - Beden seçin (XL, 2XL, vb.)
   - Renk seçin
   - Stok miktarı
   - Fiyat (opsiyonel - base price kullanılacaksa boş bırakın)
4. **Görseller** bölümüne gidin:
   - Görselleri Supabase Storage'a yükleyin
   - URL'leri ekleyin
5. **Fake Data** bölümü (opsiyonel):
   - Fake görüntülenme sayısı
   - Fake satış aralığı
   - Fake yorum sayısı
6. **Kaydet** butonuna tıklayın

### Kategori Ekleme

1. Admin panel → **Kategoriler** → **Yeni Kategori**
2. Kategori bilgilerini girin:
   - Kategori adı
   - Slug
   - Üst kategori (opsiyonel)
   - Açıklama
   - Görsel
3. **Kaydet**

### Banner Yönetimi

1. Admin panel → **Bannerlar** → **Yeni Banner**
2. Banner bilgilerini girin:
   - Başlık
   - Açıklama
   - Görsel URL (Desktop)
   - Mobil görsel URL (opsiyonel)
   - Link URL
   - Görüntüleme ayarları (Mobil/Desktop)
   - Geçerlilik tarihleri
3. **Sıralama** ile banner sırasını ayarlayın
4. **Kaydet**

### Kampanya Oluşturma

1. Admin panel → **Kampanyalar** → **Yeni Kampanya**
2. Kampanya tipini seçin:
   - **Sepette İndirim**: Sepet tutarına göre indirim
   - **İlk Sipariş İndirimi**: İlk siparişe özel
   - **X Al Y Bedava**: Belirli miktar alınca hediye
   - **Yüzdelik İndirim**: % indirim
   - **Sabit İndirim**: Sabit tutar indirim
3. Kampanya kurallarını belirleyin:
   - Minimum sepet tutarı
   - Maksimum indirim tutarı
   - Geçerli kategoriler/ürünler
4. Geçerlilik tarihlerini ayarlayın
5. Öncelik seviyesini belirleyin (Düşük, Orta, Yüksek, En Yüksek)
6. Kullanım limitlerini ayarlayın
7. **Kaydet**

### Kargo Ayarları

1. Admin panel → **Kargo** → **Kargo Firmaları**
2. Kargo firması ekleyin:
   - Firma adı
   - Firma kodu
   - API bilgileri
3. **Kargo Ücretleri** bölümüne gidin
4. Her firma için ücret tarifesi oluşturun:
   - Minimum/maksimum ağırlık
   - Minimum sepet tutarı (ücretsiz kargo için)
   - Base fiyat
   - Kg başına fiyat
   - Kapıda ödeme ücreti
5. **Kaydet**

## 7. MAIL AUTOMATION (BREVO)

### Sepet Terk Maili

1. Brevo Dashboard → **Automation** → **Workflow**
2. Yeni workflow oluşturun
3. Trigger: **Abandoned Cart**
4. 3 aşamalı email:
   - **1. Email**: Sepet terkinden 1 saat sonra
   - **2. Email**: 24 saat sonra
   - **3. Email**: 72 saat sonra
5. Her email için template oluşturun
6. İndirim kuponu ekleyin (son email)

### Sipariş Bilgilendirme

1. Yeni workflow oluşturun
2. Trigger: **Order Created** (Webhook)
3. Email template'i oluşturun:
   - Sipariş numarası
   - Ürün listesi
   - Toplam tutar
   - Teslimat adresi
4. Kargo takip linki ekleyin

## 8. TROUBLESHOOTING

### Supabase Bağlantı Hatası

- `.env.local` dosyasındaki URL ve key'leri kontrol edin
- Supabase projenizin aktif olduğundan emin olun

### RLS Hatası

- Supabase Dashboard → **Authentication** → **Policies** sayfasına gidin
- İlgili tablonun RLS kurallarını kontrol edin
- Service role key kullanarak test edin

### Storage Upload Hatası

- Bucket'ların oluşturulduğundan emin olun
- RLS politikalarını kontrol edin
- Bucket'ın public olduğundan emin olun

### Ödeme Hatası

- İyzico API key'lerini kontrol edin
- Test mode aktif mi kontrol edin
- İyzico dashboard'da işlemleri kontrol edin

## 9. GÜVENLİK NOTLARI

1. **Service Role Key**: Asla client-side'da kullanmayın!
2. **Environment Variables**: Production'da güvenli şekilde saklayın
3. **RLS**: Tüm tablolarda RLS aktif olmalı
4. **API Keys**: Düzenli olarak rotate edin
5. **HTTPS**: Production'da mutlaka HTTPS kullanın

## DESTEK

Sorularınız için:
- GitHub Issues: [Repository Issues](https://github.com/yourusername/dilay-ecommerce/issues)
- Email: support@dilay.com

