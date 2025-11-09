import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Magnetometer } from 'expo-sensors';
import { useTranslation } from 'react-i18next';

export const CompassScreen = () => {
  const { t } = useTranslation();
  const [heading, setHeading] = useState(0);

  useEffect(() => {
    Magnetometer.setUpdateInterval(100);
    const subscription = Magnetometer.addListener((data) => {
      let angle = Math.atan2(data.y, data.x) * (180 / Math.PI);
      setHeading(Math.round(angle));
    });

    return () => subscription.remove();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('compass.title')}</Text>
      <Text style={styles.direction}>{heading}°</Text>
      <Text style={styles.status}>
        {Math.abs(heading) < 15 ? t('compass.found') : t('compass.search')}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 30, color: '#333' },
  direction: { fontSize: 72, fontWeight: 'bold', color: '#007AFF', marginBottom: 20 },
  status: { fontSize: 18, color: '#666' },
});
