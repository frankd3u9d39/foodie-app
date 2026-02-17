import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';

interface FoodCardProps {
  food: {
    id: number;
    name: string;
    category: string;
    price: string;
    image?: string;
    emoji?: string;
  };
  onPress?: () => void;
  onFavoritePress?: () => void;
  isFavorite?: boolean;
}

export default function FoodCard({ food, onPress, onFavoritePress, isFavorite = false }: FoodCardProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white rounded-3xl overflow-hidden shadow-sm mr-4 w-44"
      activeOpacity={0.9}
    >
      {/* Image Container */}
      <View className="relative">
        <View className="h-40 bg-gray-50 items-center justify-center">
          {food.image ? (
            <Image source={{ uri: food.image }} className="w-full h-full" resizeMode="contain" />
          ) : (
            <Text className="text-7xl">{food.emoji || '🍽️'}</Text>
          )}
        </View>
        
        {/* Favorite Button */}
        <TouchableOpacity
          onPress={onFavoritePress}
          className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm"
          activeOpacity={0.7}
        >
          <IconSymbol 
            name="heart.fill" 
            size={20} 
            color={isFavorite ? '#8B0000' : '#D1D5DB'} 
          />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View className="p-4">
        <Text className="text-base font-bold text-gray-900 mb-1" numberOfLines={1}>
          {food.name}
        </Text>
        <Text className="text-sm text-gray-500 mb-3">{food.category}</Text>
        
        {/* Price and Add Button */}
        <View className="flex-row items-center justify-between">
          <Text className="text-lg font-bold text-gray-900">{food.price}</Text>
          <TouchableOpacity 
            className="w-9 h-9 bg-primary rounded-xl items-center justify-center"
            activeOpacity={0.8}
          >
            <Text className="text-white text-xl font-bold">+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}
