import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { I18nManager } from 'react-native';

const languages = [
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'ur', name: 'اردو', flag: '🇵🇰' },
];

export const LanguageSelector = ({ onSelect }: { onSelect: () => void }) => {
  const { i18n } = useTranslation();

  const changeLanguage = async (langCode: string) => {
    await i18n.changeLanguage(langCode);
    await AsyncStorage.setItem('appLanguage', langCode);

    // RTL desteği (Arapça & Urdu)
    const isRTL = langCode === 'ar' || langCode === 'ur';
    if (isRTL !== I18nManager.isRTL) {
      // Uygulamanın yeniden başlatılması gerekebilir
    }

    onSelect();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Dil Seçin / Select Language / اختر اللغة</Text>
      {languages.map((lang) => (
        <TouchableOpacity
          key={lang.code}
          style={styles.button}
          onPress={() => changeLanguage(lang.code)}
        >
          <Text style={styles.flag}>{lang.flag}</Text>
          <Text style={styles.buttonText}>{lang.name}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 40, textAlign: 'center', color: '#333' },
  button: { flexDirection: 'row', alignItems: 'center', padding: 18, marginVertical: 8, backgroundColor: '#007AFF', borderRadius: 12, elevation: 3 },
  flag: { fontSize: 32, marginRight: 20 },
  buttonText: { color: 'white', fontSize: 20, fontWeight: '600' },
});
