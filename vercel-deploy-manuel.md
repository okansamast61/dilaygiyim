# Vercel'e Manuel Deploy - Hızlı Rehber

## Adım 1: Projeyi ZIP'le

### Windows PowerShell:
```powershell
# Proje klasöründe terminal açın
# node_modules'ü silin (gereksiz, çok yer kaplıyor)
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue

# ZIP oluşturun
Compress-Archive -Path . -DestinationPath dilay-project.zip -Force

# ZIP oluşturuldu mu kontrol edin
Test-Path dilay-project.zip
```

### Windows Manuel:
1. Proje klasörüne gidin (`cursor_dilay`)
2. **Tüm dosyaları seçin** (Ctrl+A)
3. **Sağ tıklayın** > **"Send to"** > **"Compressed (zipped) folder"**
4. ZIP dosyasının adını `dilay-project.zip` olarak değiştirin

### Önemli:
- ✅ `.env.local` dosyası ZIP'e dahil edilmeyecek (güvenlik)
- ✅ `node_modules` ZIP'e dahil edilmeyecek (gereksiz)
- ✅ `.git` klasörü opsiyonel (eklemeyebilirsiniz)

---

## Adım 2: Vercel Hesabı Oluştur

1. Tarayıcıda [vercel.com](https://vercel.com) adresine gidin
2. Sağ üst köşede **"Sign Up"** butonuna tıklayın
3. **"Continue with Email"** seçeneğini seçin
4. Email ve şifre ile kayıt olun
5. Email'inizi doğrulayın (email'inize gelen linke tıklayın)

---

## Adım 3: Projeyi Vercel'e Upload Et

1. Vercel Dashboard'a gidin
2. **"Add New..."** butonuna tıklayın
3. **"Project"** seçeneğini seçin
4. Üstte **"Deploy"** sekmesine tıklayın
5. **"Browse"** butonuna tıklayın veya ZIP dosyasını sürükleyip bırakın
6. ZIP dosyanızı seçin: `dilay-project.zip`

---

## Adım 4: Project Settings

Upload sonrası ayarlar sayfası açılacak:

### Framework Preset:
- **"Next.js"** seçili olmalı (otomatik algılanır)

### Root Directory:
- Boş bırakın veya `./` yazın

### Build Command:
- `npm run build` (otomatik gelecek)

### Output Directory:
- `.next` (otomatik gelecek)

### Install Command:
- `npm install` (otomatik gelecek)

**Bu ayarları değiştirmenize gerek yok, olduğu gibi bırakın.**

---

## Adım 5: Environment Variables Ekleme

1. Aynı sayfada **"Environment Variables"** sekmesine tıklayın
2. `.env.local` dosyanızdan her bir değişkeni ekleyin:

### Eklenmesi Gerekenler:

```
NEXT_PUBLIC_SUPABASE_URL = https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJhbGc...
SUPABASE_SERVICE_ROLE_KEY = eyJhbGc...
NEXT_PUBLIC_APP_URL = https://your-project.vercel.app
IYZICO_API_KEY = your_key
IYZICO_SECRET_KEY = your_secret
IYZICO_BASE_URL = https://sandbox-api.iyzipay.com
IYZICO_TEST_MODE = true
BREVO_API_KEY = your_key
BREVO_SENDER_EMAIL = noreply@dilay.com
BREVO_SENDER_NAME = D'LAY
```

**Her değişken için:**
1. **"Key"** kısmına değişken adını yazın (örn: `NEXT_PUBLIC_SUPABASE_URL`)
2. **"Value"** kısmına değerini yazın
3. **Environment** olarak **"Production"**, **"Preview"** ve **"Development"** seçin (3'ünü de işaretleyin)
4. **"Add"** butonuna tıklayın
5. Bir sonraki değişken için tekrar edin

**⚠️ ÖNEMLİ:** 
- Production URL'i henüz bilmiyorsanız, deploy sonrası öğreneceksiniz
- İlk deploy'dan sonra `NEXT_PUBLIC_APP_URL`'i güncellemeniz gerekecek

---

## Adım 6: Deploy

1. Tüm environment variables'ları ekledikten sonra
2. Sayfanın altında **"Deploy"** butonuna tıklayın
3. ⏳ 2-3 dakika bekleyin (build işlemi yapılıyor)

---

## Adım 7: İlk Deploy Sonrası

### URL'i Öğrenin:
1. Deploy tamamlandıktan sonra
2. Bir URL göreceksiniz: `https://dilay-project-xxxxx.vercel.app`
3. Bu URL'i kopyalayın

### Environment Variable Güncelleme:
1. Vercel Dashboard > Projeniz > **"Settings"** > **"Environment Variables"**
2. `NEXT_PUBLIC_APP_URL` değişkenini bulun
3. **Edit** butonuna tıklayın
4. Value'yu yeni URL ile güncelleyin: `https://dilay-project-xxxxx.vercel.app`
5. **"Save"** butonuna tıklayın
6. Üstte **"Redeploy"** butonuna tıklayın

### Siteyi Test Edin:
1. URL'inize tarayıcıdan gidin
2. Site açılıyorsa başarılı! 🎉

---

## Sorun Giderme

### "Build failed" hatası:
- Environment variables'ları kontrol edin
- Vercel build loglarını okuyun (Deployments sekmesinde)
- Her değişkenin doğru eklendiğinden emin olun

### Site açılmıyor:
- Environment variables'ları kontrol edin
- Supabase bağlantısını kontrol edin
- Browser console'da (F12) hataları kontrol edin

### "Module not found":
- `package.json` dosyasının ZIP'te olduğundan emin olun
- Build loglarını kontrol edin

---

## Güncellemeler

Her değişiklik yaptığınızda:
1. Projeyi tekrar ZIP'leyin
2. Vercel Dashboard > Projeniz > **"Deployments"** > **"Redeploy"**
3. Yeni ZIP'i upload edin

**Daha pratik için:** GitLab kullanmanızı öneririm (otomatik deploy).

---

**Başarılar! 🚀**

