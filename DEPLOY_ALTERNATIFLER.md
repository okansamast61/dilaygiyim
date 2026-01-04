# GitHub Olmadan Projeyi Deploy Etme Rehberi

GitHub hesabınız yoksa veya kullanmak istemiyorsanız, projeyi deploy etmenin birkaç alternatif yolu var.

---

## 🚀 YÖNTEM 1: Vercel'e Manuel Upload (EN KOLAY)

Vercel, GitHub'a ek olarak direkt dosya upload'ı da destekler.

### Adımlar:

1. **Projeyi ZIP Olarak Hazırlayın**
   ```bash
   # Proje klasöründe terminal açın
   # Windows PowerShell'de:
   Compress-Archive -Path . -DestinationPath dilay-project.zip -Force
   
   # VEYA manuel olarak:
   # Proje klasörünü sağ tıklayın > "Send to" > "Compressed (zipped) folder"
   ```

2. **Vercel Hesabı Oluşturun**
   - [vercel.com](https://vercel.com) adresine gidin
   - "Sign Up" butonuna tıklayın
   - Email ile kayıt olun (GitHub gerekmez!)

3. **Projeyi Upload Edin**
   - Vercel Dashboard'da **"Add New..."** > **"Project"** tıklayın
   - **"Deploy"** sekmesinde **"Upload"** seçeneğini bulun
   - ZIP dosyanızı sürükleyip bırakın
   - Environment variables'ları ekleyin (`.env.local` içeriği)
   - **"Deploy"** butonuna tıklayın

**⚠️ NOT:** ZIP içinde `node_modules` olmamalı! Eğer varsa, silin ve yeniden ZIP'leyin.

---

## 🚀 YÖNTEM 2: GitLab Kullanımı

GitLab da ücretsiz ve Vercel ile entegre çalışır.

### Adımlar:

1. **GitLab Hesabı Oluşturun**
   - [gitlab.com](https://gitlab.com) adresine gidin
   - Ücretsiz hesap oluşturun

2. **Projeyi GitLab'a Push Edin**
   ```bash
   # Proje klasöründe terminal açın
   
   # Git başlat (eğer başlatılmadıysa)
   git init
   
   # .gitignore kontrol et (node_modules vs. hariç olmalı)
   
   # GitLab'da yeni proje oluşturun ve repository URL'ini alın
   # Örnek: https://gitlab.com/kullaniciadi/dilay-ecommerce.git
   
   git add .
   git commit -m "Initial commit"
   
   # GitLab remote ekleyin
   git remote add origin https://gitlab.com/kullaniciadi/dilay-ecommerce.git
   
   git branch -M main
   git push -u origin main
   ```

3. **Vercel'e Bağlayın**
   - Vercel Dashboard > **"Add New..."** > **"Project"**
   - **"Import Git Repository"** tıklayın
   - **"GitLab"** seçeneğini seçin
   - GitLab hesabınızı bağlayın
   - Repository'nizi seçin
   - Deploy edin

---

## 🚀 YÖNTEM 3: Bitbucket Kullanımı

Bitbucket da ücretsiz Git hosting sağlar.

### Adımlar:

1. **Bitbucket Hesabı Oluşturun**
   - [bitbucket.org](https://bitbucket.org) adresine gidin
   - Ücretsiz hesap oluşturun

2. **Projeyi Push Edin**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   
   # Bitbucket'ta yeni repository oluşturun
   # Repository URL'i alın
   
   git remote add origin https://bitbucket.org/kullaniciadi/dilay-ecommerce.git
   git branch -M main
   git push -u origin main
   ```

3. **Vercel'e Bağlayın**
   - Vercel'de **"Import Git Repository"**
   - **"Bitbucket"** seçin ve bağlayın

---

## 🚀 YÖNTEM 4: Lokal Git + Netlify Drop

Netlify Drop, dosya sürükle-bırak ile deploy sağlar.

### Adımlar:

1. **Projeyi Build Edin**
   ```bash
   npm run build
   ```
   
   Bu işlem `.next` klasörü oluşturur.

2. **Netlify Drop'a Upload**
   - [app.netlify.com/drop](https://app.netlify.com/drop) adresine gidin
   - `.next` klasörünü ve `public` klasörünü ZIP'leyin
   - ZIP'i sürükleyip bırakın
   - Environment variables ekleyin

**⚠️ NOT:** Bu yöntem Next.js için ideal değildir. Vercel daha iyidir.

---

## 🚀 YÖNTEM 5: Lokal Geliştirme ve Test (Production Deploy Yok)

Sadece kendi bilgisayarınızda çalıştırmak istiyorsanız:

```bash
# Development modu
npm run dev

# Production build (test için)
npm run build
npm start
```

Bu durumda:
- ✅ Lokal olarak çalışır (localhost:3000)
- ✅ İnternet'ten erişilemez
- ✅ Sadece kendi bilgisayarınızdan kullanılabilir

---

## 🚀 YÖNTEM 6: VPS/Hosting ile Manuel Deploy

Kendi sunucunuz varsa:

### Gereksinimler:
- Node.js 18+ yüklü
- PM2 (process manager)
- Nginx (reverse proxy - opsiyonel)

### Adımlar:

1. **Dosyaları Sunucuya Yükleyin**
   - FTP, SCP veya direkt erişim ile
   - Proje klasörünü sunucuya kopyalayın

2. **Sunucuda Kurulum**
   ```bash
   # Sunucuya SSH ile bağlanın
   ssh kullanici@sunucu-ip
   
   # Proje klasörüne gidin
   cd /path/to/dilay-ecommerce
   
   # Dependencies yükleyin
   npm install --production
   
   # Build edin
   npm run build
   
   # PM2 ile çalıştırın
   npm install -g pm2
   pm2 start npm --name "dilay" -- start
   pm2 save
   pm2 startup
   ```

3. **Environment Variables**
   - Sunucuda `.env.local` dosyası oluşturun
   - Veya PM2 ecosystem dosyası kullanın

---

## 📋 HANGİ YÖNTEMİ SEÇMELİYİM?

| Yöntem | Kolaylık | Maliyet | Önerilen |
|--------|----------|---------|----------|
| Vercel Manuel Upload | ⭐⭐⭐⭐⭐ | Ücretsiz | ✅ En Kolay |
| GitLab + Vercel | ⭐⭐⭐⭐ | Ücretsiz | ✅ İyi |
| Bitbucket + Vercel | ⭐⭐⭐⭐ | Ücretsiz | ✅ İyi |
| Netlify Drop | ⭐⭐⭐ | Ücretsiz | ⚠️ Next.js için ideal değil |
| Lokal Geliştirme | ⭐⭐⭐⭐⭐ | Ücretsiz | ✅ Sadece test için |
| VPS/Hosting | ⭐⭐ | Ücretli | ⚠️ Teknik bilgi gerekir |

**ÖNERİ:** Yöntem 1 (Vercel Manuel Upload) veya Yöntem 2 (GitLab) en pratik seçeneklerdir.

---

## 🔧 DETAYLI: VERCEL MANUEL UPLOAD ADIMLARI

### 1. Projeyi Hazırlama

```bash
# Proje klasöründe
# node_modules'ü temizle (ZIP boyutunu küçültmek için)
rm -rf node_modules
# VEYA Windows PowerShell'de:
Remove-Item -Recurse -Force node_modules

# .git klasörünü de eklemeyebilirsiniz (opsiyonel)
# Remove-Item -Recurse -Force .git
```

### 2. .env Dosyasını Hazırlama

Vercel'de environment variables eklerken şunları hazır bulundurun:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `IYZICO_API_KEY`
- `IYZICO_SECRET_KEY`
- Diğer tüm environment variables

### 3. ZIP Oluşturma

**Windows:**
```powershell
# PowerShell'de
Compress-Archive -Path . -DestinationPath dilay-project.zip -Force
```

**Manuel:**
- Proje klasörünü seçin
- Sağ tıklayın > "Send to" > "Compressed (zipped) folder"

### 4. Vercel'e Upload

1. [vercel.com](https://vercel.com) > Sign Up (Email ile)
2. Dashboard > **"Add New..."** > **"Project"**
3. Üst kısımda **"Deploy"** sekmesine tıklayın
4. **"Browse"** veya drag & drop ile ZIP'i yükleyin
5. **Project Settings:**
   - Framework Preset: **Next.js**
   - Root Directory: `./` (boş bırakın)
   - Build Command: `npm run build`
   - Output Directory: `.next`
6. **Environment Variables** sekmesine gidin
7. Her bir değişkeni tek tek ekleyin
8. **"Deploy"** butonuna tıklayın

### 5. İlk Deploy Sonrası

- Vercel otomatik bir URL verecek (örn: `dilay-project.vercel.app`)
- Bu URL'yi Supabase'de `NEXT_PUBLIC_APP_URL` olarak güncelleyin
- Environment variable'ı Vercel'de de güncelleyin
- **Redeploy** edin

---

## 🔧 DETAYLI: GITLAB KURULUMU

### 1. GitLab'da Repository Oluşturma

1. [gitlab.com](https://gitlab.com) > Sign Up
2. Dashboard > **"+ New project/repository"**
3. **"Create blank project"**
4. Project name: `dilay-ecommerce`
5. Visibility: **Private** veya **Public** (tercihiniz)
6. **"Create project"**

### 2. Lokal Git Kurulumu

```bash
# Git yüklü değilse, önce yükleyin:
# Windows: https://git-scm.com/download/win

# Proje klasöründe
git init

# .gitignore kontrol et (eğer yoksa oluşturun)
# node_modules, .next, .env.local vs. ignore edilmeli

git add .
git commit -m "Initial commit"

# GitLab'dan alınan repository URL'i
git remote add origin https://gitlab.com/kullaniciadi/dilay-ecommerce.git

git branch -M main
git push -u origin main
```

### 3. Vercel'e Bağlama

1. Vercel Dashboard > **"Add New..."** > **"Project"**
2. **"Import Git Repository"**
3. **"GitLab"** seçeneğini seçin
4. GitLab hesabınızı bağlayın (ilk defa)
5. Repository'nizi seçin: `dilay-ecommerce`
6. **"Import"**
7. Environment variables ekleyin
8. **"Deploy"**

**Artık GitLab'a push yaptığınızda otomatik deploy olur!**

---

## ⚠️ ÖNEMLİ NOTLAR

### Environment Variables Güvenliği

- ✅ `.env.local` dosyasını **asla** ZIP'e dahil etmeyin
- ✅ Vercel'de environment variables'ları manuel ekleyin
- ✅ Production için `IYZICO_TEST_MODE=false` yapın

### Dosya Boyutu

- ZIP içinde `node_modules` olmamalı (çok büyük)
- Vercel otomatik `npm install` yapacak
- `.git` klasörü opsiyonel (eklemeyebilirsiniz)

### Güncellemeler

**Manuel Upload Yöntemi:**
- Her değişiklikte yeniden ZIP yapıp upload etmeniz gerekir

**GitLab/Bitbucket Yöntemi:**
- `git push` yaptığınızda otomatik deploy olur (daha pratik)

---

## 🆘 SORUN GİDERME

### "Build failed" hatası

1. Environment variables'ları kontrol edin
2. `package.json` dosyasının doğru olduğundan emin olun
3. Vercel build loglarını kontrol edin

### "Module not found" hatası

1. `package.json` içinde tüm dependencies'lerin olduğundan emin olun
2. Build loglarını kontrol edin

### Deploy başarılı ama site çalışmıyor

1. Environment variables'ları kontrol edin
2. Supabase connection'ı kontrol edin
3. Browser console'da hataları kontrol edin

---

**Başarılar! 🎉**

Herhangi bir sorunla karşılaşırsanız, hangi yöntemi kullandığınızı ve hata mesajını belirtin.

