import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

export const CounterScreen = () => {
  const { t } = useTranslation();
  const [tawaf, setTawaf] = useState(0);
  const [safa, setSafa] = useState(0);

  return (
    <View style={styles.container}>
      {/* Tavaf */}
      <View style={styles.box}>
        <Text style={styles.label}>{t('rituals.tawaf')}</Text>
        <Text style={styles.count}>{tawaf}/7</Text>
        <TouchableOpacity style={styles.button} onPress={() => setTawaf(Math.min(tawaf + 1, 7))}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setTawaf(0)}>
          <Text style={styles.reset}>{t('common.reset')}</Text>
        </TouchableOpacity>
      </View>

      {/* Safa-Marwa */}
      <View style={styles.box}>
        <Text style={styles.label}>{t('rituals.safa')}</Text>
        <Text style={styles.count}>{safa}/7</Text>
        <TouchableOpacity style={styles.button} onPress={() => setSafa(Math.min(safa + 1, 7))}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setSafa(0)}>
          <Text style={styles.reset}>{t('common.reset')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'space-around', padding: 30, backgroundColor: '#f5f5f5' },
  box: { alignItems: 'center', backgroundColor: 'white', padding: 30, borderRadius: 12, elevation: 3 },
  label: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, color: '#333' },
  count: { fontSize: 56, color: '#007AFF', marginBottom: 20 },
  button: { backgroundColor: '#007AFF', paddingHorizontal: 25, paddingVertical: 12, borderRadius: 8, marginBottom: 10 },
  buttonText: { color: 'white', fontSize: 24, fontWeight: 'bold' },
  reset: { color: '#666', fontSize: 16 },
});
