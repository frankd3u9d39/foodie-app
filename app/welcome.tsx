import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

const slides = [
  {
    id: 1,
    image: require('@/assets/images/burger.png'),
    width: 500, 
    height: 500,
    marginBottom: 32,
    title: 'Quick delivery at\nyour doorstep',
    description: 'Order your favorite food from nearby restaurants',
  },
  {
    id: 2,
    image: require('@/assets/images/pizza.png'),
    title: 'Enjoy delicious\nfood anytime',
    description: 'Browse through hundreds of restaurants and cuisines',
  },
  {
    id: 3,
    emoji: '🚀',
    title: 'Fast & reliable\ndelivery service',
    description: 'Track your order in real-time from kitchen to doorstep',
  },
];

export default function WelcomeScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();

  const handleNext = async () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      // Mark that user has seen the welcome screen
      await AsyncStorage.setItem('hasSeenWelcome', 'true');
      router.replace('/(auth)/login');
    }
  };

  const handleSkip = async () => {
    // Mark that user has seen the welcome screen
    await AsyncStorage.setItem('hasSeenWelcome', 'true');
    router.replace('/(auth)/login');
  };

  const handleBack = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const slide = slides[currentSlide];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar style="dark" />
      
      {/* Header with Back and Skip Buttons */}
      <View className="px-5 pt-2 flex-row justify-between items-center">
        {currentSlide > 0 ? (
          <TouchableOpacity 
            onPress={handleBack} 
            className="flex-row items-center"
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={24} color="#6B7280" />
            <Text className="text-gray-500 font-semibold ml-1">Back</Text>
          </TouchableOpacity>
        ) : (
          <View style={{ width: 70 }} />
        )}
        <TouchableOpacity onPress={handleSkip}>
          <Text className="text-gray-500 font-semibold">Skip</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View className="flex-1 items-center justify-center px-8">
        {slide.image ? (
          <Image 
            source={slide.image} 
            style={{ width: 350, height: 350, marginBottom: 32 }}
            resizeMode="contain"
          />
        ) : (
          <Text className="text-9xl mb-8">{slide.emoji}</Text>
        )}
        <Text className="text-3xl font-bold text-gray-900 text-center mb-4">
          {slide.title}
        </Text>
        <Text className="text-base text-gray-500 text-center">
          {slide.description}
        </Text>
      </View>

      {/* Pagination Dots */}
      <View className="flex-row justify-center mb-8">
        {slides.map((_, index) => (
          <View
            key={index}
            className={`h-2 rounded-full mx-1 ${
              index === currentSlide ? 'w-8 bg-primary' : 'w-2 bg-gray-300'
            }`}
          />
        ))}
      </View>

      {/* Next Button */}
      <View className="px-5 pb-8">
        <TouchableOpacity
          onPress={handleNext}
          className="bg-primary rounded-2xl py-4 items-center shadow-sm"
          activeOpacity={0.8}
        >
          <Text className="text-white font-bold text-base">
            {currentSlide === slides.length - 1 ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
