import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, RefreshControl, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api from '@/services/api';
import { useAuth } from '@/context/AuthContext';

export default function RestaurantOrdersScreen() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<'all' | 'pending' | 'preparing' | 'ready'>('all');

  useEffect(() => {
    if (user?.role === 'restaurant') {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/restaurant/orders');
      setOrders(response.data.data || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchOrders();
  };

  const updateOrderStatus = async (orderId: number, status: string) => {
    try {
      await api.put(`/restaurant/orders/${orderId}/status`, { status });
      fetchOrders();
    } catch (error) {
      Alert.alert('Error', 'Failed to update order status');
    }
  };

  const getStatusColor = (status: string) => {
    const colors: any = {
      pending: 'bg-yellow-100 text-yellow-800',
      accepted: 'bg-blue-100 text-blue-800',
      preparing: 'bg-purple-100 text-purple-800',
      ready: 'bg-green-100 text-green-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter((o: any) => o.order_status === filter);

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
        <Text className="text-2xl font-bold text-black mb-4">Orders</Text>

        {/* Filter Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
          {['all', 'pending', 'preparing', 'ready'].map((f) => (
            <TouchableOpacity
              key={f}
              className={`px-4 py-2 rounded-full mr-2 ${
                filter === f ? 'bg-primary' : 'bg-gray-100'
              }`}
              onPress={() => setFilter(f as any)}
            >
              <Text className={`font-semibold capitalize ${
                filter === f ? 'text-white' : 'text-gray-700'
              }`}>
                {f}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView
        className="flex-1 px-6"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {filteredOrders.length === 0 ? (
          <View className="py-12 items-center">
            <Text className="text-gray-500">No orders found</Text>
          </View>
        ) : (
          filteredOrders.map((order: any) => (
            <View key={order.id} className="bg-white rounded-2xl p-4 mb-4 border border-gray-100 shadow-sm">
              <View className="flex-row justify-between items-start mb-3">
                <View>
                  <Text className="font-bold text-black text-base">Order #{order.order_number}</Text>
                  <Text className="text-gray-600 text-sm mt-1">{order.customer?.name}</Text>
                </View>
                <View className={`px-3 py-1 rounded-full ${getStatusColor(order.order_status)}`}>
                  <Text className="text-xs font-semibold capitalize">{order.order_status}</Text>
                </View>
              </View>

              <View className="border-t border-gray-100 pt-3 mb-3">
                {order.order_items?.map((item: any, idx: number) => (
                  <View key={idx} className="flex-row justify-between mb-2">
                    <Text className="text-gray-700">{item.quantity}x {item.menu_item?.name}</Text>
                    <Text className="text-gray-700">${item.subtotal}</Text>
                  </View>
                ))}
              </View>

              <View className="flex-row justify-between items-center border-t border-gray-100 pt-3">
                <Text className="font-bold text-black text-lg">${order.total_amount}</Text>
                {order.order_status === 'pending' && (
                  <View className="flex-row space-x-2">
                    <TouchableOpacity
                      className="bg-primary px-4 py-2 rounded-lg"
                      onPress={() => updateOrderStatus(order.id, 'accepted')}
                    >
                      <Text className="text-white font-semibold">Accept</Text>
                    </TouchableOpacity>
                  </View>
                )}
                {order.order_status === 'accepted' && (
                  <TouchableOpacity
                    className="bg-purple-500 px-4 py-2 rounded-lg"
                    onPress={() => updateOrderStatus(order.id, 'preparing')}
                  >
                    <Text className="text-white font-semibold">Start Preparing</Text>
                  </TouchableOpacity>
                )}
                {order.order_status === 'preparing' && (
                  <TouchableOpacity
                    className="bg-green-500 px-4 py-2 rounded-lg"
                    onPress={() => updateOrderStatus(order.id, 'ready')}
                  >
                    <Text className="text-white font-semibold">Mark Ready</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
