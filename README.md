# 🕌 Umre Mobil Uygulaması - Çok Dilli

Expo React Native ile geliştirilmiş, 5 dilde (Türkçe, Arapça, İngilizce, Fransızca, Urduca) çalışan modern bir Umre rehber uygulaması.

## ✨ Özellikler

- 🧭 **Kabe Yönü Bulucu (Pusula)** - Manyetik sensör kullanarak Kabe yönünü gösterir
- 🔢 **Tavaf & Sa'y Sayacı** - İbadet sayılarını takip edin
- 🌍 **Çok Dilli Arayüz**
  - 🇹🇷 Türkçe
  - 🇸🇦 Arapça (RTL desteği)
  - 🇬🇧 İngilizce
  - 🇫🇷 Fransızca
  - 🇵🇰 Urduca (RTL desteği)
- 💾 **Dil Seçimi Hatırlama** - Seçtiğiniz dil kaydedilir
- 📱 **Responsive Tasarım** - Her ekran boyutuna uyumlu

## 🚀 Kurulum

### Gereksinimler
- Node.js (v18 veya üzeri)
- npm veya yarn
- Expo CLI
- Expo Go uygulaması (mobil cihazınızda)

### Adımlar

```bash
# 1. Depoyu klonlayın
git clone https://github.com/KULLANICI_ADIN/umre-app.git
cd umre-app

# 2. Bağımlılıkları yükleyin
npm install

# 3. Uygulamayı başlatın
npx expo start
```

Telefonunuzdan **Expo Go** uygulaması ile QR kodu okutun.

## 📂 Proje Yapısı

```
umre-app/
├── app/
│   ├── (screens)/
│   │   ├── HomeScreen.tsx
│   │   ├── CompassScreen.tsx
│   │   └── CounterScreen.tsx
│   ├── components/
│   │   └── LanguageSelector.tsx
│   ├── locales/
│   │   ├── tr/translation.json
│   │   ├── ar/translation.json
│   │   ├── en/translation.json
│   │   ├── fr/translation.json
│   │   └── ur/translation.json
│   └── utils/
│       └── i18n.ts
├── App.tsx
├── package.json
├── app.json
└── tsconfig.json
```

## 🛠️ Teknolojiler

- **React Native** (0.73.6)
- **Expo** (~50.0.14)
- **TypeScript** (5.1.3)
- **React Navigation** - Ekran yönlendirme
- **i18next** - Çoklu dil desteği
- **Expo Sensors** - Manyetometre (pusula)
- **AsyncStorage** - Yerel veri depolama

## 📱 Ekranlar

### Ana Sayfa
- Dil seçimi (ilk açılışta)
- Özellik kartları (Pusula, Sayaç, vb.)

### Pusula Ekranı
- Gerçek zamanlı Kabe yönü
- Derece gösterimi
- Görsel geri bildirim

### Sayaç Ekranı
- Tavaf sayacı (0-7)
- Safa-Marwa sayacı (0-7)
- Sıfırlama butonları

## 🌐 Yeni Dil Ekleme

1. `/app/locales/` klasörüne yeni dil klasörü ekleyin (örn: `de/`)
2. İçine `translation.json` dosyası oluşturun
3. `/app/utils/i18n.ts` dosyasına dili ekleyin:

```typescript
import de from '../locales/de/translation.json';

const resources = {
  // ... mevcut diller
  de: { translation: de },
};
```

4. `LanguageSelector.tsx` içindeki `languages` dizisine ekleyin:

```typescript
{ code: 'de', name: 'Deutsch', flag: '🇩🇪' }
```

## 📦 Build (Yayınlama)

### Android APK

```bash
npx eas build --platform android
```

### iOS

```bash
npx eas build --platform ios
```

> **Not:** EAS Build için Expo hesabı gereklidir.

## 🤝 Katkıda Bulunma

1. Bu projeyi fork edin
2. Feature branch oluşturun (`git checkout -b feature/yeniOzellik`)
3. Değişikliklerinizi commit edin (`git commit -m 'Yeni özellik: ...'`)
4. Branch'i push edin (`git push origin feature/yeniOzellik`)
5. Pull Request oluşturun

## 📄 Lisans

MIT License

## 👨‍💻 Geliştirici

GitHub: [@KULLANICI_ADIN](https://github.com/KULLANICI_ADIN)

## 🙏 Teşekkürler

- Expo Team
- React Native Community
- i18next Contributors

---

**Not:** Uygulama gerçek bir Qibla pusulası değildir. Doğru yön için yerel cami veya güvenilir kaynaklara danışın.
