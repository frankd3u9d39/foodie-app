import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, RefreshControl, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api from '@/services/api';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useAuth } from '@/context/AuthContext';

export default function RestaurantMenuScreen() {
  const { user } = useAuth();
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (user?.role === 'restaurant') {
      fetchMenuItems();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchMenuItems = async () => {
    try {
      const response = await api.get('/restaurant/menu-items');
      setMenuItems(response.data.data || []);
    } catch (error) {
      console.error('Error fetching menu items:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchMenuItems();
  };

  const handleDelete = (id: number) => {
    Alert.alert(
      'Delete Item',
      'Are you sure you want to delete this item?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await api.delete(`/restaurant/menu-items/${id}`);
              fetchMenuItems();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete item');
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
      <View className="px-6 py-4 flex-row justify-between items-center">
        <Text className="text-2xl font-bold text-black">Menu Items</Text>
        <TouchableOpacity className="bg-primary rounded-full w-12 h-12 items-center justify-center">
          <IconSymbol name="plus" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView
        className="flex-1 px-6"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {menuItems.length === 0 ? (
          <View className="py-12 items-center">
            <Text className="text-gray-500">No menu items yet</Text>
            <Text className="text-gray-400 text-sm mt-2">Tap + to add your first item</Text>
          </View>
        ) : (
          menuItems.map((item: any) => (
            <View key={item.id} className="bg-white rounded-2xl p-4 mb-4 border border-gray-100 shadow-sm">
              <View className="flex-row">
                <View className="w-20 h-20 bg-gray-200 rounded-xl mr-4" />
                <View className="flex-1">
                  <View className="flex-row justify-between items-start">
                    <View className="flex-1">
                      <Text className="font-bold text-black text-base">{item.name}</Text>
                      <Text className="text-gray-600 text-sm mt-1" numberOfLines={2}>
                        {item.description}
                      </Text>
                      <Text className="text-primary font-bold text-lg mt-2">${item.price}</Text>
                    </View>
                    <View className="flex-row">
                      <TouchableOpacity className="w-8 h-8 items-center justify-center">
                        <IconSymbol name="pencil" size={18} color="#666" />
                      </TouchableOpacity>
                      <TouchableOpacity 
                        className="w-8 h-8 items-center justify-center ml-2"
                        onPress={() => handleDelete(item.id)}
                      >
                        <IconSymbol name="trash" size={18} color="#8B0000" />
                      </TouchableOpacity>
                    </View>
                  </View>
                  <View className="flex-row items-center mt-2">
                    <View className={`px-2 py-1 rounded-full ${item.is_available ? 'bg-green-100' : 'bg-red-100'}`}>
                      <Text className={`text-xs font-semibold ${item.is_available ? 'text-green-800' : 'text-red-800'}`}>
                        {item.is_available ? 'Available' : 'Unavailable'}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
