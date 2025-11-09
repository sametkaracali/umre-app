import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import './app/utils/i18n';

import { LanguageSelector } from './app/components/LanguageSelector';
import { HomeScreen } from './app/(screens)/HomeScreen';
import { CompassScreen } from './app/(screens)/CompassScreen';
import { CounterScreen } from './app/(screens)/CounterScreen';

const Stack = createStackNavigator();

export default function App() {
  const [isLanguageSelected, setIsLanguageSelected] = useState(false);

  useEffect(() => {
    checkLanguage();
  }, []);

  const checkLanguage = async () => {
    const lang = await AsyncStorage.getItem('appLanguage');
    setIsLanguageSelected(!!lang);
  };

  if (!isLanguageSelected) {
    return <LanguageSelector onSelect={() => setIsLanguageSelected(true)} />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#007AFF' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Umre Rehberi' }} />
        <Stack.Screen name="Compass" component={CompassScreen} options={{ title: 'Kabe Yönü' }} />
        <Stack.Screen name="Counter" component={CounterScreen} options={{ title: 'Sayaclar' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
