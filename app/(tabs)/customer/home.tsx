import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, RefreshControl,Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/context/AuthContext';
import api from '@/services/api';
import { useRouter } from 'expo-router';
import { IconSymbol } from '@/components/ui/icon-symbol';
import RestaurantCard from '@/components/RestaurantCard';
import FoodCard from '@/components/FoodCard';
import CategoryChip from '@/components/CategoryChip';
import SearchBar from '@/components/SearchBar';
import PromoCarousel from '@/components/PromoCarousel';


  // Helper function to get full image URL
  const getImageUrl = (imagePath: string | undefined | null) => {
    if (!imagePath) return null;
    
    // If it's already a full URL (http:// or https://), return as is
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      return imagePath;
    }
    
    // If it's a local file URI (file://, content://), return as is
    if (imagePath.startsWith('file://') || imagePath.startsWith('content://')) {
      return imagePath;
    }
    
    // Otherwise, construct full URL from backend
    const baseUrl = 'http://10.224.157.1:8000';
    // Remove leading slash if present
    const cleanPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
    return `${baseUrl}${cleanPath}`;
  };

const CATEGORIES = [
  { label: 'All', icon: '🍽️' },
  { label: 'Pizza', icon: '🍕' },
  { label: 'Burger', icon: '🍔' },
  { label: 'Sushi', icon: '🍣' },
  { label: 'Pasta', icon: '🍝' },
  { label: 'Salad', icon: '🥗' },
];

const POPULAR_FOODS = [
  { id: 1, name: 'Hamburger', category: 'Burger', price: '₦2,500', emoji: '🍔' },
  { id: 2, name: 'Pepperoni Pizza', category: 'Pizza', price: '₦3,500', emoji: '🍕' },
  { id: 3, name: 'Cheese Sandwich', category: 'Sandwich', price: '₦2,000', emoji: '🥪' },
  { id: 4, name: 'Sushi Roll', category: 'Sushi', price: '₦4,500', emoji: '🍣' },
];

const NEAREST_FOODS = [
  { id: 5, name: 'Classic Burger', category: 'Burger', price: '₦2,800', emoji: '🍔' },
  { id: 6, name: 'Margherita Pizza', category: 'Pizza', price: '₦3,200', emoji: '🍕' },
  { id: 7, name: 'Chicken Sandwich', category: 'Sandwich', price: '₦2,200', emoji: '🥪' },
  { id: 8, name: 'Pasta Carbonara', category: 'Pasta', price: '₦3,800', emoji: '🍝' },
];

export default function CustomerHomeScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    if (user?.role === 'customer') {
      fetchRestaurants();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchRestaurants = async () => {
    try {
      const response = await api.get('/customer/restaurants');
      setRestaurants(response.data.data || []);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchRestaurants();
  };

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#8B0000" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#8B0000" />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Header */}
        <View className="px-5 pt-2 pb-4">
          <View className="flex-row justify-between items-center mb-5">
            <View>
              <Text className="text-gray-500 text-sm">Good day 👋</Text>
              <Text className="text-2xl font-bold text-gray-900 mt-1">{user?.name || 'Guest'}</Text>
            </View>
            <TouchableOpacity className="w-12 h-12 bg-gray-100 rounded-full items-center justify-center" style={{marginLeft:90}}>
              <IconSymbol name="bell.fill" size={22} color="#374151" />
            </TouchableOpacity>

            <View className=" bg-white rounded-full items-center justify-center overflow-hidden border-2 border-gray-100" style={{width:50,height:50}}>
                            {getImageUrl(user?.profile_image) ? (
                              <Image 
                                source={{ uri: getImageUrl(user?.profile_image) || undefined }} 
                                className="w-full h-full"
                                resizeMode="cover"
                                onError={(error) => {
                                  console.log('Image load error:', error.nativeEvent.error);
                                  console.log('Attempted URL:', getImageUrl(user?.profile_image));
                                }}
                              />
                            ) : (
                              <Text className="text-primary text-3xl font-bold">
                                {user?.name?.charAt(0).toUpperCase() || 'U'}
                              </Text>
                            )}
                          </View>

          </View>

          {/* Search Bar */}
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search restaurants or food..."
          />
        </View>

        {/* Promo Carousel */}
        <PromoCarousel />

        {/* Categories */}
        <View className="mb-5">
          <View className="px-5 mb-3">
            <Text className="text-lg font-bold text-gray-900">Categories</Text>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20 }}
          >
            {CATEGORIES.map((category) => (
              <CategoryChip
                key={category.label}
                label={category.label}
                icon={category.icon}
                selected={selectedCategory === category.label}
                onPress={() => setSelectedCategory(category.label)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Popular Food */}
        <View className="mb-6">
          <View className="px-5 mb-4">
            <View className="flex-row justify-between items-center">
              <Text className="text-lg font-bold text-gray-900">Popular Food</Text>
              <TouchableOpacity>
                <Text className="text-primary font-semibold text-sm">See All</Text>
              </TouchableOpacity>
            </View>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20 }}
          >
            {POPULAR_FOODS.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
                onPress={() => {}}
                onFavoritePress={() => {}}
                isFavorite={false}
              />
            ))}
          </ScrollView>
        </View>

        {/* Nearest */}
        <View className="mb-6">
          <View className="px-5 mb-4">
            <View className="flex-row justify-between items-center">
              <Text className="text-lg font-bold text-gray-900">Nearest</Text>
              <TouchableOpacity>
                <Text className="text-primary font-semibold text-sm">See All</Text>
              </TouchableOpacity>
            </View>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20 }}
          >
            {NEAREST_FOODS.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
                onPress={() => {}}
                onFavoritePress={() => {}}
                isFavorite={false}
              />
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
