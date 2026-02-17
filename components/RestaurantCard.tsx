import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

interface RestaurantCardProps {
  restaurant: {
    id: number;
    business_name: string;
    description?: string;
    cuisine_type?: string;
    average_rating?: number;
    image?: string;
  };
  onPress?: () => void;
}

export default function RestaurantCard({ restaurant, onPress }: RestaurantCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white rounded-3xl mb-4 overflow-hidden shadow-sm"
      activeOpacity={0.9}
    >
      <View className="h-48 bg-gray-200">
        {restaurant.image ? (
          <Image source={{ uri: restaurant.image }} className="w-full h-full" resizeMode="cover" />
        ) : (
          <View className="w-full h-full items-center justify-center">
            <Text className="text-gray-400 text-4xl">🍽️</Text>
          </View>
        )}
      </View>
      <View className="p-4">
        <Text className="text-lg font-bold text-gray-900 mb-1">{restaurant.business_name}</Text>
        {restaurant.description && (
          <Text className="text-gray-600 text-sm mb-3" numberOfLines={2}>
            {restaurant.description}
          </Text>
        )}
        <View className="flex-row items-center">
          <View className="flex-row items-center bg-primary/10 px-3 py-1 rounded-full mr-2">
            <Text className="text-primary font-bold text-sm">★ {restaurant.average_rating || '4.5'}</Text>
          </View>
          {restaurant.cuisine_type && (
            <View className="bg-gray-100 px-3 py-1 rounded-full">
              <Text className="text-gray-700 text-sm font-medium">{restaurant.cuisine_type}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}
