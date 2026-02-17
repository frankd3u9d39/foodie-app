import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

interface FoodItemCardProps {
  item: {
    id: number;
    name: string;
    description?: string;
    price: number;
    image?: string;
  };
  onPress?: () => void;
  onAddPress?: () => void;
}

export default function FoodItemCard({ item, onPress, onAddPress }: FoodItemCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white rounded-3xl mb-4 overflow-hidden shadow-sm flex-row"
      activeOpacity={0.9}
    >
      <View className="w-28 h-28 bg-gray-200">
        {item.image ? (
          <Image source={{ uri: item.image }} className="w-full h-full" resizeMode="cover" />
        ) : (
          <View className="w-full h-full items-center justify-center">
            <Text className="text-4xl">🍽️</Text>
          </View>
        )}
      </View>
      <View className="flex-1 p-4 justify-between">
        <View>
          <Text className="text-base font-bold text-gray-900 mb-1">{item.name}</Text>
          {item.description && (
            <Text className="text-gray-600 text-xs" numberOfLines={2}>
              {item.description}
            </Text>
          )}
        </View>
        <View className="flex-row justify-between items-center">
          <Text className="text-primary font-bold text-lg">${item.price.toFixed(2)}</Text>
          <TouchableOpacity
            onPress={onAddPress}
            className="bg-primary w-8 h-8 rounded-full items-center justify-center"
            activeOpacity={0.8}
          >
            <Text className="text-white font-bold text-lg">+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}
