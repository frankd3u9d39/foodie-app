import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, RefreshControl, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api from '@/services/api';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useAuth } from '@/context/AuthContext';

export default function RiderDeliveriesScreen() {
  const { user } = useAuth();
  const [deliveries, setDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [tab, setTab] = useState<'available' | 'active'>('available');

  useEffect(() => {
    // Only fetch if user is a rider
    if (user?.role === 'rider') {
      fetchDeliveries();
    } else {
      setLoading(false);
    }
  }, [tab, user]);

  const fetchDeliveries = async () => {
    try {
      const endpoint = tab === 'available' 
        ? '/rider/deliveries/available'
        : '/rider/deliveries/history';
      const response = await api.get(endpoint);
      setDeliveries(response.data.data || []);
    } catch (error) {
      console.error('Error fetching deliveries:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchDeliveries();
  };

  const acceptDelivery = async (id: number) => {
    try {
      await api.post(`/rider/deliveries/${id}/accept`);
      fetchDeliveries();
      Alert.alert('Success', 'Delivery accepted');
    } catch (error) {
      Alert.alert('Error', 'Failed to accept delivery');
    }
  };

  const updateStatus = async (id: number, status: string) => {
    try {
      await api.put(`/rider/deliveries/${id}/status`, { status });
      fetchDeliveries();
    } catch (error) {
      Alert.alert('Error', 'Failed to update status');
    }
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
        <Text className="text-2xl font-bold text-black mb-4">Deliveries</Text>

        {/* Tabs */}
        <View className="flex-row bg-gray-100 rounded-xl p-1 mb-4">
          <TouchableOpacity
            className={`flex-1 py-3 rounded-lg ${tab === 'available' ? 'bg-white' : ''}`}
            onPress={() => setTab('available')}
          >
            <Text className={`text-center font-semibold ${tab === 'available' ? 'text-black' : 'text-gray-500'}`}>
              Available
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 py-3 rounded-lg ${tab === 'active' ? 'bg-white' : ''}`}
            onPress={() => setTab('active')}
          >
            <Text className={`text-center font-semibold ${tab === 'active' ? 'text-black' : 'text-gray-500'}`}>
              Active
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        className="flex-1 px-6"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {deliveries.length === 0 ? (
          <View className="py-12 items-center">
            <IconSymbol name="shippingbox" size={48} color="#CCC" />
            <Text className="text-gray-500 mt-4">No deliveries available</Text>
          </View>
        ) : (
          deliveries.map((delivery: any) => (
            <View key={delivery.id} className="bg-white rounded-2xl p-4 mb-4 border border-gray-100 shadow-sm">
              <View className="flex-row justify-between items-start mb-3">
                <View className="flex-1">
                  <Text className="font-bold text-black text-base">Order #{delivery.order?.order_number}</Text>
                  <Text className="text-gray-600 text-sm mt-1">{delivery.order?.restaurant?.business_name}</Text>
                </View>
                <View className="bg-green-100 px-3 py-1 rounded-full">
                  <Text className="text-green-800 text-xs font-semibold">${delivery.order?.delivery_fee}</Text>
                </View>
              </View>

              <View className="border-t border-gray-100 pt-3 mb-3">
                <View className="flex-row items-start mb-2">
                  <IconSymbol name="location.fill" size={16} color="#666" />
                  <Text className="flex-1 ml-2 text-gray-700 text-sm">
                    {delivery.order?.address?.street_address}
                  </Text>
                </View>
                <View className="flex-row items-start">
                  <IconSymbol name="clock" size={16} color="#666" />
                  <Text className="flex-1 ml-2 text-gray-700 text-sm">
                    {delivery.order?.estimated_delivery_time || '30 mins'}
                  </Text>
                </View>
              </View>

              {tab === 'available' ? (
                <TouchableOpacity
                  className="bg-primary rounded-xl py-3 items-center"
                  onPress={() => acceptDelivery(delivery.id)}
                >
                  <Text className="text-white font-bold">Accept Delivery</Text>
                </TouchableOpacity>
              ) : (
                <View className="flex-row space-x-2">
                  <TouchableOpacity
                    className="flex-1 bg-blue-500 rounded-xl py-3 items-center"
                    onPress={() => updateStatus(delivery.id, 'picked_up')}
                  >
                    <Text className="text-white font-semibold">Picked Up</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    className="flex-1 bg-green-500 rounded-xl py-3 items-center"
                    onPress={() => updateStatus(delivery.id, 'delivered')}
                  >
                    <Text className="text-white font-semibold">Delivered</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
