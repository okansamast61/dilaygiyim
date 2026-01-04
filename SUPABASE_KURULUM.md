# Supabase Kurulum Rehberi - Başlangıç Seviyesi

Bu rehber, Supabase'i hiç bilmeyenler için adım adım hazırlanmıştır. Her adımı sırayla takip edin.

---

## 🔍 SUPABASE NEDİR?

Supabase, Firebase'e alternatif açık kaynaklı bir platformdur. Veritabanı, kullanıcı kimlik doğrulama, dosya depolama gibi özellikler sağlar. Bizim projemizde veritabanı ve dosya depolama için kullanacağız.

---

## 📋 ADIM 1: SUPABASE HESABI OLUŞTURMA

### 1.1. Supabase Web Sitesine Gidin

1. Tarayıcınızı açın (Chrome, Firefox, Edge vb.)
2. Adres çubuğuna şunu yazın: `https://supabase.com`
3. Enter tuşuna basın

### 1.2. Kayıt Olun

1. Sayfanın sağ üst köşesinde **"Start your project"** veya **"Sign in"** butonunu görürsünüz
2. Bu butona tıklayın
3. Karşınıza iki seçenek çıkacak:
   - **Sign in with GitHub** (Önerilen - GitHub hesabınız varsa)
   - **Sign in with Email** (Email ile kayıt)

**GitHub ile Kayıt (Önerilen):**

1. **"Sign in with GitHub"** butonuna tıklayın
2. GitHub hesabınız yoksa önce GitHub'da hesap oluşturun:
   - `https://github.com` adresine gidin
   - Ücretsiz hesap oluşturun (5 dakika sürer)
3. GitHub'a giriş yaptıktan sonra Supabase'e dönün
4. Supabase'in GitHub'a erişim izni isteyecektir
5. **"Authorize"** veya **"İzin Ver"** butonuna tıklayın

**Email ile Kayıt:**

1. **"Sign in with Email"** seçeneğini seçin
2. Email adresinizi girin
3. Şifre belirleyin
4. Email'inize gelen doğrulama linkine tıklayın

---

## 📋 ADIM 2: YENİ PROJE OLUŞTURMA

### 2.1. Dashboard'a Gidin

1. Supabase'e giriş yaptıktan sonra otomatik olarak **Dashboard** sayfasına yönlendirilirsiniz
2. Eğer başka bir sayfada kaldıysanız, sol üst köşedeki **Supabase** logosuna tıklayarak Dashboard'a dönebilirsiniz

### 2.2. Yeni Proje Oluştur

1. Dashboard'da **"New Project"** (Yeni Proje) butonunu görürsünüz
2. Bu butona tıklayın

### 2.3. Proje Bilgilerini Doldurun

Karşınıza bir form çıkacak. Şu bilgileri doldurun:

#### Organization (Organizasyon)
- **Name**: Kendi adınızı veya organizasyon adını yazın (örn: "Benim Firma")
- Eğer hiç organizasyonunuz yoksa, yeni bir tane oluşturacaksınız

#### Project Details (Proje Detayları)
- **Name**: `dilay-ecommerce` yazın (veya istediğiniz bir isim)
- **Database Password**: **ÇOK ÖNEMLİ!** Güçlü bir şifre belirleyin ve **mutlaka bir yere not edin!**
  - Örnek güçlü şifre: `Dilay2024!Secure#Pass`
  - Bu şifreyi unutursanız veritabanına erişemezsiniz!

#### Region (Bölge)
- Size en yakın bölgeyi seçin:
  - Türkiye için: **Europe West** (Frankfurt) veya **Europe Central** (Paris) önerilir
  - Dropdown menüden bir bölge seçin

#### Pricing Plan (Fiyatlandırma Planı)
- **Free tier** seçeneğini seçin (başlangıç için yeterli)

### 2.4. Projeyi Oluşturun

1. Formu doldurduktan sonra sayfanın altında **"Create new project"** butonuna tıklayın
2. ⏳ **2-3 dakika bekleyin** - Supabase projenizi hazırlıyor
3. Proje hazır olduğunda otomatik olarak proje sayfasına yönlendirileceksiniz

**Not:** Eğer hata alırsanız:
- Database password'unuzun yeterince güçlü olduğundan emin olun
- Farklı bir proje adı deneyin

---

## 📋 ADIM 3: SQL ŞEMALARINI ÇALIŞTIRMA

Bu adımda, projeniz için gerekli veritabanı tablolarını oluşturacağız.

### 3.1. SQL Editor'u Açın

1. Sol tarafta bir menü görürsünüz (menü görünmüyorsa üstteki **☰** ikonuna tıklayın)
2. Menüden **"SQL Editor"** seçeneğine tıklayın
3. Karşınıza SQL Editor sayfası gelecek

### 3.2. İlk SQL Dosyasını Çalıştırma (schema.sql)

⚠️ **ÖNEMLİ:** Eğer "relation does not exist" hatası alırsanız, önce **`SUPABASE_SQL_HATALARI.md`** dosyasını okuyun!

1. Projenizde `supabase/schema.sql` dosyasını açın
   - Bu dosyayı bulamazsanız, VS Code veya herhangi bir metin editörü ile açın
2. **Tüm içeriği seçin** (Ctrl+A veya Cmd+A) ve **kopyalayın** (Ctrl+C veya Cmd+C)
   - **ÇOK ÖNEMLİ:** Dosyanın **TAMAMINI** kopyaladığınızdan emin olun!

3. Supabase SQL Editor'a dönün
4. Editor'da **"New query"** butonuna tıklayın (veya boş bir alan görürsünüz)
5. Kopyaladığınız tüm kodu **yapıştırın** (Ctrl+V veya Cmd+V)

6. Sağ altta **"Run"** butonuna tıklayın
   - Alternatif: Klavyede **Ctrl+Enter** (Windows) veya **Cmd+Enter** (Mac) tuşlarına basın

7. ⏳ **30-60 saniye bekleyin** - Bu işlem biraz zaman alabilir
8. Sağ tarafta veya altta **"Success"** veya **"Success. No rows returned"** mesajı görürseniz başarılı demektir!
   - ❌ Hata mesajı görürseniz:
     - Hata mesajını **tam olarak** okuyun
     - Eğer "relation does not exist" hatası alırsanız → **`SUPABASE_SQL_HATALARI.md`** dosyasına bakın
     - Diğer hatalar için hata mesajını kaydedin ve yardım isteyin

### 3.3. İkinci SQL Dosyasını Çalıştırma (rls.sql)

1. Yeni bir query oluşturun:
   - SQL Editor'da üstte **"+ New query"** butonuna tıklayın
   - VEYA mevcut kodun altına tıklayıp temizleyin

2. `supabase/rls.sql` dosyasını açın
3. **Tüm içeriği kopyalayın**
4. SQL Editor'a yapıştırın
5. **"Run"** butonuna tıklayın (veya Ctrl+Enter)
6. Başarı mesajını bekleyin

### 3.4. Üçüncü SQL Dosyasını Çalıştırma (storage.sql)

1. Yeni bir query oluşturun
2. `supabase/storage.sql` dosyasını açın
3. **Tüm içeriği kopyalayın**
4. SQL Editor'a yapıştırın
5. **"Run"** butonuna tıklayın
6. Başarı mesajını bekleyin

**✅ Tebrikler! Veritabanı yapınız hazır!**

---

## 📋 ADIM 4: API KEY'LERİNİ VE URL'LERİ ALMA

Bu adımda, projenizin Supabase'e bağlanması için gerekli bilgileri alacağız.

### 4.1. Settings Sayfasına Gidin

1. Sol menüden **"Settings"** (Ayarlar) seçeneğine tıklayın
2. Açılan alt menüden **"API"** seçeneğine tıklayın

### 4.2. Project URL'yi Kopyalayın

1. Sayfanın üst kısmında **"Project URL"** başlığı altında bir URL görürsünüz
   - Örnek: `https://abcdefghijklmnop.supabase.co`
2. Bu URL'nin yanında **kopyalama ikonu** (📋) var
3. Bu ikona tıklayarak URL'yi kopyalayın
4. **Bir not defterine yapıştırın** - Daha sonra kullanacağız

### 4.3. Anon/Public Key'i Kopyalayın

1. Aynı sayfada **"anon public"** veya **"anon key"** başlığı altında uzun bir metin görürsünüz
   - Örnek: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (çok uzun bir metin)
2. Bu metnin yanındaki **kopyalama ikonuna** tıklayın
3. **Not defterinize yapıştırın**

### 4.4. Service Role Key'i Kopyalayın (ÖNEMLİ - GİZLİ!)

⚠️ **UYARI:** Bu key çok önemli ve gizlidir! Asla başkalarıyla paylaşmayın!

1. Sayfada biraz aşağı inin
2. **"service_role"** veya **"service_role key"** başlığını bulun
3. Yanında **"Show"** (Göster) butonu göreceksiniz
4. **"Show"** butonuna tıklayın
5. Uzun bir metin görünecek (anon key gibi)
6. **Kopyalama ikonuna** tıklayarak kopyalayın
7. **Güvenli bir yere kaydedin** (şifre yöneticisi kullanabilirsiniz)

---

## 📋 ADIM 5: STORAGE BUCKET'LARINI KONTROL ETME

Bu adımda, dosya yükleme için gerekli klasörlerin (bucket) oluşup oluşmadığını kontrol edeceğiz.

### 5.1. Storage Sayfasına Gidin

1. Sol menüden **"Storage"** seçeneğine tıklayın
2. Karşınıza Storage sayfası gelecek

### 5.2. Bucket'ları Kontrol Edin

Aşağıdaki 3 bucket'ın listede görünmesi gerekir:
- ✅ **product-images**
- ✅ **banners**
- ✅ **categories**

Eğer bu bucket'lar görünüyorsa, bir sonraki adıma geçebilirsiniz.

### 5.3. Bucket Yoksa Oluşturma (Gerekirse)

Eğer bucket'lar görünmüyorsa:

1. **"+ New bucket"** butonuna tıklayın
2. **Bucket name**: `product-images` yazın
3. **Public bucket** seçeneğini **işaretleyin** (✅)
4. **"Create bucket"** butonuna tıklayın

Aynı işlemi diğer iki bucket için de yapın:
- `banners` (Public ✅)
- `categories` (Public ✅)

---

## 📋 ADIM 6: ENVIRONMENT VARIABLES AYARLAMA

Bu adımda, Next.js projenizin Supabase'e bağlanabilmesi için gerekli ayarları yapacağız.

### 6.1. .env.local Dosyası Oluşturma

1. Projenizin ana klasörüne gidin (örnek: `C:\Users\okans\Desktop\cursor_dilay`)
2. VS Code veya herhangi bir metin editörü ile bu klasörü açın
3. Ana klasörde `.env.local` adında **yeni bir dosya** oluşturun
   - **Önemli:** Dosya adı `.env.local` olmalı (başında nokta var!)
   - Eğer dosya adı görünmüyorsa, editörünüzde "Show hidden files" seçeneğini açın

### 6.2. Environment Variables'ları Yazma

`.env.local` dosyasını açın ve aşağıdaki içeriği yazın:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=buraya_project_url_yapıştırın
NEXT_PUBLIC_SUPABASE_ANON_KEY=buraya_anon_key_yapıştırın
SUPABASE_SERVICE_ROLE_KEY=buraya_service_role_key_yapıştırın
```

**Örnek doldurulmuş hali:**

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTY0MDAwMDAwMCwiZXhwIjoxOTU1NTc2MDAwfQ.abcdefghijklmnopqrstuvwxyz1234567890
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoic2VydmljZV9yb2xlIiwiaWF0IjoxNjQwMDAwMDAwLCJleHAiOjE5NTU1NzYwMDB9.zyxwvutsrqponmlkjihgfedcba0987654321
```

**Nasıl Doldurulur:**

1. `NEXT_PUBLIC_SUPABASE_URL=` yazdıktan sonra, Adım 4.2'de kopyaladığınız URL'yi yapıştırın
2. `NEXT_PUBLIC_SUPABASE_ANON_KEY=` yazdıktan sonra, Adım 4.3'te kopyaladığınız anon key'i yapıştırın
3. `SUPABASE_SERVICE_ROLE_KEY=` yazdıktan sonra, Adım 4.4'te kopyaladığınız service role key'i yapıştırın

### 6.3. Dosyayı Kaydetme

1. Dosyayı kaydedin (Ctrl+S veya Cmd+S)
2. **Önemli:** `.env.local` dosyası asla Git'e commit edilmemelidir (zaten `.gitignore` dosyasında olmalı)

---

## 📋 ADIM 7: İLK TEST - BAĞLANTIYI KONTROL ETME

Şimdi her şeyin çalışıp çalışmadığını test edelim.

### 7.1. Development Server'ı Başlatın

1. Terminal'i açın (VS Code'da Ctrl+` veya üst menüden Terminal > New Terminal)
2. Şu komutu yazın ve Enter'a basın:

```bash
npm run dev
```

3. Birkaç saniye bekleyin
4. Terminal'de şu mesajı görmelisiniz:
   ```
   ✓ Ready in X seconds
   ○ Local: http://localhost:3000
   ```

### 7.2. Tarayıcıda Kontrol Edin

1. Tarayıcınızı açın
2. Adres çubuğuna yazın: `http://localhost:3000`
3. Enter'a basın
4. Eğer hata yoksa, sayfa açılmalı!

**Hata Alırsanız:**

- Terminal'deki hata mesajını okuyun
- `.env.local` dosyasındaki değerleri kontrol edin
- Supabase projenizin aktif olduğundan emin olun (Dashboard'da kontrol edin)

---

## 📋 ADIM 8: İLK ADMIN KULLANICISI OLUŞTURMA

### 8.1. Kayıt Ol Sayfasına Gidin

1. Tarayıcıda `http://localhost:3000/auth/login` adresine gidin
2. **"Hesabınız yok mu? Kayıt olun"** linkine tıklayın

### 8.2. Admin Hesabıyla Kayıt Olun

1. **E-posta**: `admin@dilay.com` yazın (veya istediğiniz bir email)
2. **Şifre**: Güçlü bir şifre belirleyin (örn: `Admin123!Secure`)
3. **"Kayıt Ol"** butonuna tıklayın
4. Email'inize doğrulama linki gelecek (Supabase ayarlarına bağlı)

### 8.3. Kullanıcıyı Admin Yapma

1. Supabase Dashboard'a dönün
2. Sol menüden **"Authentication"** (Kimlik Doğrulama) seçeneğine tıklayın
3. Alt menüden **"Users"** (Kullanıcılar) seçeneğine tıklayın
4. Liste içinde az önce kayıt olduğunuz email'i bulun
5. O satıra tıklayın veya sağ taraftaki **"..."** menüsünden **"Edit user"** seçin

#### Yöntem 1: SQL ile (Önerilen)

1. Sol menüden **"SQL Editor"** seçin
2. Yeni query oluşturun
3. Aşağıdaki SQL kodunu yazın (email adresinizi değiştirin):

```sql
UPDATE user_profiles 
SET role = 'admin' 
WHERE email = 'admin@dilay.com';
```

4. **"Run"** butonuna tıklayın
5. Başarı mesajını bekleyin

#### Yöntem 2: Dashboard'dan

1. **"Authentication"** > **"Users"** sayfasında kullanıcıyı bulun
2. Kullanıcıya tıklayın
3. **"Raw App Meta Data"** veya **"User Metadata"** bölümüne gidin
4. Şu JSON'ı ekleyin:

```json
{
  "role": "admin"
}
```

5. **"Save"** butonuna tıklayın

**✅ Artık admin yetkisine sahipsiniz!**

---

## ✅ KURULUM TAMAMLANDI!

Tebrikler! Supabase kurulumu tamamlandı. Artık:

1. ✅ Veritabanınız hazır
2. ✅ Storage bucket'larınız hazır
3. ✅ API bağlantıları yapıldı
4. ✅ İlk admin kullanıcınız oluşturuldu

### Sonraki Adımlar

1. Admin panel'e giriş yapın: `http://localhost:3000/auth/login`
2. Admin email ve şifrenizle giriş yapın
3. `/admin` sayfasına yönlendirileceksiniz
4. Artık ürün, kategori, banner ekleyebilirsiniz!

---

## 🆘 SIK KARŞILAŞILAN SORUNLAR

### Sorun 1: "Invalid API key" hatası

**Çözüm:**
- `.env.local` dosyasındaki key'leri kontrol edin
- Boşluk veya yanlış karakter olmamalı
- Key'leri Supabase'den yeniden kopyalayın

### Sorun 2: SQL çalıştırırken hata alıyorum

**Çözüm:**
- SQL kodunu tam olarak kopyaladığınızdan emin olun
- Önceki query'leri temizleyin
- Hata mesajını okuyun, genellikle neyin yanlış olduğunu söyler

### Sorun 3: Bucket'lar görünmüyor

**Çözüm:**
- `storage.sql` dosyasını doğru çalıştırdığınızdan emin olun
- Manuel olarak bucket oluşturabilirsiniz (Adım 5.3)

### Sorun 4: Kullanıcı admin olmuyor

**Çözüm:**
- Email adresinin doğru olduğundan emin olun
- SQL Editor'da şu sorguyu çalıştırarak kontrol edin:

```sql
SELECT email, role FROM user_profiles WHERE email = 'admin@dilay.com';
```

### Sorun 5: "Connection refused" hatası

**Çözüm:**
- Supabase projenizin aktif olduğundan emin olun
- Dashboard'a girin ve projenin durumunu kontrol edin
- Project URL'nin doğru olduğundan emin olun

---

## 📞 YARDIM

Eğer yukarıdaki çözümler işe yaramazsa:

1. Hata mesajını tam olarak kopyalayın
2. Terminal çıktısını ekran görüntüsü alın
3. Supabase Dashboard'daki durumu kontrol edin
4. Detaylı hata açıklaması ile birlikte yardım isteyin

---

**Başarılar! 🎉**

