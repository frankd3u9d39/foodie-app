import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, RefreshControl, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api from '@/services/api';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useAuth } from '@/context/AuthContext';

export default function AdminRestaurantsScreen() {
  const { user } = useAuth();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchRestaurants();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchRestaurants = async () => {
    try {
      const response = await api.get('/admin/restaurants');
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

  const approveRestaurant = async (id: number) => {
    try {
      await api.put(`/admin/restaurants/${id}/approve`);
      fetchRestaurants();
      Alert.alert('Success', 'Restaurant approved');
    } catch (error) {
      Alert.alert('Error', 'Failed to approve restaurant');
    }
  };

  const suspendRestaurant = async (id: number) => {
    Alert.alert(
      'Suspend Restaurant',
      'Are you sure you want to suspend this restaurant?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Suspend',
          style: 'destructive',
          onPress: async () => {
            try {
              await api.put(`/admin/restaurants/${id}/suspend`);
              fetchRestaurants();
            } catch (error) {
              Alert.alert('Error', 'Failed to suspend restaurant');
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#8B0000" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-6 py-4">
        <Text className="text-2xl font-bold text-black mb-4">Restaurants</Text>
      </View>

      <ScrollView
        className="flex-1 px-6"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {restaurants.length === 0 ? (
          <View className="py-12 items-center">
            <Text className="text-gray-500">No restaurants found</Text>
          </View>
        ) : (
          restaurants.map((restaurant: any) => (
            <View key={restaurant.id} className="bg-white rounded-2xl p-4 mb-4 border border-gray-100 shadow-sm">
              <View className="flex-row items-start mb-3">
                <View className="w-16 h-16 bg-gray-200 rounded-xl mr-3" />
                <View className="flex-1">
                  <Text className="font-bold text-black text-base">{restaurant.business_name}</Text>
                  <Text className="text-gray-600 text-sm mt-1">{restaurant.email}</Text>
                  <View className="flex-row items-center mt-2">
                    <IconSymbol name="star.fill" size={14} color="#FCD34D" />
                    <Text className="text-gray-700 text-sm ml-1">
                      {restaurant.average_rating || '0.0'} • {restaurant.total_reviews || 0} reviews
                    </Text>
                  </View>
                </View>
                <View className={`px-3 py-1 rounded-full ${
                  restaurant.status === 'approved' ? 'bg-green-100' : 
                  restaurant.status === 'pending' ? 'bg-yellow-100' : 'bg-red-100'
                }`}>
                  <Text className={`text-xs font-semibold capitalize ${
                    restaurant.status === 'approved' ? 'text-green-800' : 
                    restaurant.status === 'pending' ? 'text-yellow-800' : 'text-red-800'
                  }`}>
                    {restaurant.status}
                  </Text>
                </View>
              </View>

              {restaurant.status === 'pending' && (
                <View className="flex-row space-x-2 mt-3 border-t border-gray-100 pt-3">
                  <TouchableOpacity
                    className="flex-1 bg-primary rounded-xl py-3 items-center"
                    onPress={() => approveRestaurant(restaurant.id)}
                  >
                    <Text className="text-white font-semibold">Approve</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    className="flex-1 bg-gray-100 rounded-xl py-3 items-center"
                    onPress={() => suspendRestaurant(restaurant.id)}
                  >
                    <Text className="text-gray-700 font-semibold">Reject</Text>
                  </TouchableOpacity>
                </View>
              )}

              {restaurant.status === 'approved' && (
                <TouchableOpacity
                  className="mt-3 border-t border-gray-100 pt-3"
                  onPress={() => suspendRestaurant(restaurant.id)}
                >
                  <Text className="text-red-600 font-semibold text-center">Suspend Restaurant</Text>
                </TouchableOpacity>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
