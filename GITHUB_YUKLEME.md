# GitHub'a Yükleme Adımları

## 1. Git Kurulumu (Eğer kurulu değilse)

Git'i indirin ve yükleyin: https://git-scm.com/download/win

## 2. GitHub'da Yeni Repository Oluşturun

1. https://github.com adresine gidin
2. Sağ üstteki "+" butonuna tıklayın
3. "New repository" seçin
4. Repository adı: `umre-app`
5. "Create repository" butonuna tıklayın

## 3. Terminal Komutları

PowerShell'de şu komutları sırayla çalıştırın:

```powershell
# Proje klasörüne git
cd C:\Users\samet\umre-app

# Git'i başlat
git init

# Tüm dosyaları ekle
git add .

# İlk commit
git commit -m "Initial commit: Expo React Native Umre App with 5 languages"

# Ana branch'i main olarak ayarla
git branch -M main

# GitHub repository'nizi bağlayın (KULLANICI_ADIN'ı kendi GitHub kullanıcı adınızla değiştirin)
git remote add origin https://github.com/KULLANICI_ADIN/umre-app.git

# Kodu GitHub'a yükle
git push -u origin main
```

## 4. Bağımlılıkları Yükleyin

```powershell
# Node paketlerini yükle
npm install
```

## 5. Uygulamayı Çalıştırın

```powershell
# Expo'yu başlat
npx expo start
```

## 6. Expo Go ile Test Edin

1. Telefonunuza **Expo Go** uygulamasını yükleyin
2. QR kodu telefonunuzla okutun
3. Uygulama telefonunuzda açılacak

## Notlar

- GitHub kullanıcı adınızı doğru yazdığınızdan emin olun
- İlk push'ta GitHub kullanıcı adı ve şifrenizi (veya personal access token) girmeniz istenecektir
- Eğer hata alırsanız, repository'nin doğru oluşturulduğundan emin olun

## Güncelleme Yapmak İçin

```powershell
git add .
git commit -m "Yaptığınız değişikliğin açıklaması"
git push
```
