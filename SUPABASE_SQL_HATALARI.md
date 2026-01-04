# SQL Dosyalarını Çalıştırırken Karşılaşılan Hatalar ve Çözümleri

## ❌ Hata: "relation does not exist"

Bu hata, tabloların yanlış sırada oluşturulmaya çalışılmasından kaynaklanır.

### Çözüm: Dosyaları Doğru Sırada Çalıştırın

**ÇALIŞTIRMA SIRASI:**
1. ✅ **ÖNCE**: `schema.sql`
2. ✅ **SONRA**: `rls.sql`
3. ✅ **EN SON**: `storage.sql`

### Adım Adım Çözüm

#### 1. Tüm Tabloları Temizleme (Gerekirse)

Eğer hatalı bir durumdaysanız, önce tüm tabloları temizleyin:

**⚠️ DİKKAT:** Bu işlem TÜM VERİLERİ SİLECEKTİR! Sadece yeni kurulum için yapın!

SQL Editor'da şu kodu çalıştırın:

```sql
-- Tüm tabloları sil (dikkatli olun!)
DROP TABLE IF EXISTS reviews CASCADE;
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS favorites CASCADE;
DROP TABLE IF EXISTS banners CASCADE;
DROP TABLE IF EXISTS coupons CASCADE;
DROP TABLE IF EXISTS campaign_usage CASCADE;
DROP TABLE IF EXISTS campaigns CASCADE;
DROP TABLE IF EXISTS shipping_rates CASCADE;
DROP TABLE IF EXISTS shipping_companies CASCADE;
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS cart_items CASCADE;
DROP TABLE IF EXISTS carts CASCADE;
DROP TABLE IF EXISTS addresses CASCADE;
DROP TABLE IF EXISTS user_profiles CASCADE;
DROP TABLE IF EXISTS product_variants CASCADE;
DROP TABLE IF EXISTS product_images CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS categories CASCADE;

-- Fonksiyonları sil
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;
DROP FUNCTION IF EXISTS generate_order_number() CASCADE;
DROP FUNCTION IF EXISTS set_order_number() CASCADE;
```

#### 2. Schema.sql'i Çalıştırma

1. SQL Editor'da **"+ New query"** butonuna tıklayın
2. `schema.sql` dosyasının **TAMAMINI** kopyalayın
3. Yapıştırın ve **Run** butonuna tıklayın
4. **"Success"** mesajını bekleyin (30-60 saniye sürebilir)
5. Hata varsa, hata mesajını okuyun

**Önemli Kontroller:**
- ✅ "Success. No rows returned" mesajını görmelisiniz
- ❌ Herhangi bir hata mesajı görürseniz, hatayı okuyun ve bana bildirin

#### 3. RLS.sql'i Çalıştırma

1. **Yeni bir query** oluşturun (eskiyi temizlemeyin, sadece yeni açın)
2. `rls.sql` dosyasının **TAMAMINI** kopyalayın
3. Yapıştırın ve **Run** butonuna tıklayın
4. **"Success"** mesajını bekleyin

#### 4. Storage.sql'i Çalıştırma

1. **Yeni bir query** oluşturun
2. `storage.sql` dosyasının **TAMAMINI** kopyalayın
3. Yapıştırın ve **Run** butonuna tıklayın
4. **"Success"** mesajını bekleyin

---

## ❌ Hata: "column does not exist"

Bu hata, bir tablonun sütununa referans yapılırken o sütunun olmamasından kaynaklanır.

### Çözüm

1. `schema.sql` dosyasının başarıyla çalıştığından emin olun
2. Tabloları kontrol edin:
   - Sol menüden **"Table Editor"** seçin
   - Tabloların listelendiğini kontrol edin

---

## ❌ Hata: "permission denied" veya "must be owner"

Bu hata, yeterli izinlerinizin olmamasından kaynaklanır.

### Çözüm

1. Supabase projenizin **owner** olduğunuzdan emin olun
2. Proje ayarlarından izinlerinizi kontrol edin
3. Projeyi yeniden oluşturmayı deneyin

---

## ❌ Hata: "function already exists"

Bu hata, aynı fonksiyonun iki kez oluşturulmaya çalışılmasından kaynaklanır.

### Çözüm

1. `CREATE OR REPLACE FUNCTION` kullanıldığından emin olun (schema.sql'de zaten var)
2. Eğer hala hata alıyorsanız, yukarıdaki "Tüm Tabloları Temizleme" adımını uygulayın

---

## ✅ Başarılı Kurulum Kontrolü

Kurulumun başarılı olduğunu kontrol etmek için:

### 1. Tabloları Kontrol Edin

SQL Editor'da şu sorguyu çalıştırın:

```sql
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public'
ORDER BY table_name;
```

Şu tabloları görmelisiniz:
- addresses
- banners
- campaign_usage
- campaigns
- cart_items
- carts
- categories
- coupons
- favorites
- notifications
- order_items
- orders
- product_images
- products
- product_variants
- reviews
- shipping_companies
- shipping_rates
- user_profiles

### 2. RLS'yi Kontrol Edin

```sql
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
AND rowsecurity = true;
```

Tüm tablolarda `rowsecurity = true` olmalı.

### 3. Storage Bucket'ları Kontrol Edin

1. Sol menüden **"Storage"** seçin
2. Şu bucket'ları görmelisiniz:
   - product-images
   - banners
   - categories

---

## 🆘 Hala Sorun Mu Yaşıyorsunuz?

1. **Hata mesajını tam olarak kopyalayın**
2. **Hangi SQL dosyasını çalıştırırken hata aldığınızı belirtin**
3. **SQL Editor'da "History" sekmesinden son çalıştırdığınız sorguyu kontrol edin**
4. **Supabase Dashboard'da projenizin aktif olduğundan emin olun**

---

## 📝 Notlar

- Her SQL dosyasını **ayrı bir query'de** çalıştırın
- Dosyaları **tamamen** kopyalayın (eksik satır olmamalı)
- Her dosyayı çalıştırdıktan sonra **başarı mesajını** bekleyin
- Hata alırsanız, **önceki sorguları temizlemeyin** - yeni query açın

---

**Başarılar! 🎉**

