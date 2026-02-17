import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function CustomerFavoritesScreen() {
  const [favorites] = useState([
    { id: 1, name: 'Margherita Pizza', restaurant: 'Pizza Palace', price: '₦3,500', rating: '4.8', category: 'Pizza' },
    { id: 2, name: 'Classic Burger', restaurant: 'Burger House', price: '₦2,500', rating: '4.7', category: 'Burger' },
    { id: 3, name: 'California Roll', restaurant: 'Sushi Bar', price: '₦4,500', rating: '4.9', category: 'Sushi' },
    { id: 4, name: 'Pepperoni Pizza', restaurant: 'Pizza Palace', price: '₦4,000', rating: '4.8', category: 'Pizza' },
  ]);

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} className="pb-24">
        <View className="px-5 pt-2 pb-4">
          <View className="flex-row justify-between items-center mb-6">
            <View>
              <Text className="text-2xl font-bold text-gray-900">Your Favorites</Text>
              <Text className="text-gray-500 text-sm mt-1">{favorites.length} items saved</Text>
            </View>
            <TouchableOpacity className="w-12 h-12 bg-gray-100 rounded-2xl items-center justify-center">
              <IconSymbol name="line.3.horizontal.decrease" size={22} color="#374151" />
            </TouchableOpacity>
          </View>

          {favorites.length === 0 ? (
            <View className="py-20 items-center">
              <View className="w-32 h-32 bg-gray-100 rounded-full items-center justify-center mb-6">
                <IconSymbol name="heart.fill" size={60} color="#E5E7EB" />
              </View>
              <Text className="text-xl font-bold text-gray-900 mb-2">No Favorites Yet</Text>
              <Text className="text-gray-500 text-center px-8">
                Start adding your favorite foods and restaurants here
              </Text>
            </View>
          ) : (
            <View className="space-y-4">
              {favorites.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100"
                  activeOpacity={0.9}
                >
                  <View className="flex-row p-4">
                    <View className="w-24 h-24 bg-gray-100 rounded-2xl items-center justify-center">
                      <Text className="text-4xl">
                        {item.category === 'Pizza' ? '🍕' : item.category === 'Burger' ? '🍔' : '🍣'}
                      </Text>
                    </View>
                    <View className="flex-1 ml-4 justify-between">
                      <View>
                        <Text className="text-base font-bold text-gray-900">{item.name}</Text>
                        <Text className="text-sm text-gray-500 mt-1">{item.restaurant}</Text>
                        <View className="flex-row items-center mt-2">
                          <View className="bg-primary/10 px-2 py-1 rounded-lg mr-2">
                            <Text className="text-primary font-bold text-xs">★ {item.rating}</Text>
                          </View>
                          <Text className="text-gray-400 text-xs">{item.category}</Text>
                        </View>
                      </View>
                    </View>
                    <View className="justify-between items-end">
                      <TouchableOpacity className="w-10 h-10 bg-primary/10 rounded-xl items-center justify-center">
                        <IconSymbol name="heart.fill" size={20} color="#8B0000" />
                      </TouchableOpacity>
                      <Text className="text-primary font-bold text-base">{item.price}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Recommended Section */}
          {favorites.length > 0 && (
            <View className="mt-8">
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-lg font-bold text-gray-900">You Might Also Like</Text>
                <TouchableOpacity>
                  <Text className="text-primary text-sm font-semibold">See All</Text>
                </TouchableOpacity>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} className="-mx-5 px-5">
                {[
                  { name: 'Cheese Sandwich', price: '₦2,000', emoji: '🥪' },
                  { name: 'Pasta Carbonara', price: '₦3,800', emoji: '🍝' },
                  { name: 'Caesar Salad', price: '₦2,800', emoji: '🥗' },
                ].map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    className="bg-gray-50 rounded-3xl p-4 mr-3 w-40"
                    activeOpacity={0.9}
                  >
                    <View className="w-full h-32 bg-white rounded-2xl items-center justify-center mb-3">
                      <Text className="text-5xl">{item.emoji}</Text>
                    </View>
                    <Text className="text-sm font-bold text-gray-900 mb-1">{item.name}</Text>
                    <Text className="text-primary font-bold text-sm">{item.price}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
