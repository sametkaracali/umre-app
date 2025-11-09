import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
  Home: undefined;
  Compass: undefined;
  Counter: undefined;
};

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

type Props = {
  navigation: HomeScreenNavigationProp;
};

export const HomeScreen = ({ navigation }: Props) => {
  const { t } = useTranslation();

  const features = [
    { key: 'compass', icon: '🧭', screen: 'Compass' },
    { key: 'counter', icon: '🔢', screen: 'Counter' },
    { key: 'prayers', icon: '🕌', screen: 'Counter' },
    { key: 'dhikr', icon: '📿', screen: 'Counter' },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>{t('home.title')}</Text>
      <Text style={styles.subtitle}>{t('home.subtitle')}</Text>

      <View style={styles.grid}>
        {features.map((feature) => (
          <TouchableOpacity
            key={feature.key}
            style={styles.card}
            onPress={() => navigation.navigate(feature.screen as any)}
          >
            <Text style={styles.icon}>{feature.icon}</Text>
            <Text style={styles.cardText}>{t(`home.${feature.key}`)}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { fontSize: 28, fontWeight: 'bold', marginTop: 20, marginHorizontal: 20, marginBottom: 5, color: '#333' },
  subtitle: { fontSize: 16, color: '#666', marginHorizontal: 20, marginBottom: 30 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around', paddingHorizontal: 10 },
  card: { width: '45%', backgroundColor: 'white', padding: 20, marginVertical: 10, borderRadius: 12, elevation: 3, alignItems: 'center' },
  icon: { fontSize: 48, marginBottom: 10 },
  cardText: { fontSize: 16, fontWeight: '600', color: '#333', textAlign: 'center' },
});
