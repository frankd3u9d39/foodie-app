import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, ActivityIndicator } from 'react-native';

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    checkFirstLaunch();
  }, []);

  const checkFirstLaunch = async () => {
    try {
      const hasSeenWelcome = await AsyncStorage.getItem('hasSeenWelcome');
      const token = await AsyncStorage.getItem('auth_token');

      if (!hasSeenWelcome) {
        // First time opening the app - show welcome screen
        router.replace('/welcome');
      } else if (token) {
        // User is logged in - will be handled by _layout.tsx
        router.replace('/(tabs)/customer/home');
      } else {
        // User has seen welcome but not logged in
        router.replace('/(auth)/login');
      }
    } catch (error) {
      console.error('Error checking first launch:', error);
      router.replace('/welcome');
    }
  };

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <ActivityIndicator size="large" color="#8B0000" />
    </View>
  );
}
