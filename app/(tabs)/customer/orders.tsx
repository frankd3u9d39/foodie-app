import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import api from '@/services/api';
import { useAuth } from '@/context/AuthContext';

export default function CustomerOrdersScreen() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<'active' | 'history'>('active');

  useEffect(() => {
    if (user?.role === 'customer') {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      const response = await api.get('/customer/orders');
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

  const getStatusColor = (status: string) => {
    const colors: any = {
      pending: 'bg-yellow-100 text-yellow-800',
      accepted: 'bg-blue-100 text-blue-800',
      preparing: 'bg-purple-100 text-purple-800',
      ready: 'bg-green-100 text-green-800',
      picked_up: 'bg-indigo-100 text-indigo-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const activeOrders = orders.filter((o: any) => 
    !['delivered', 'cancelled'].includes(o.order_status)
  );
  const historyOrders = orders.filter((o: any) => 
    ['delivered', 'cancelled'].includes(o.order_status)
  );

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#8B0000" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-5 pt-2 pb-4">
        <Text className="text-2xl font-bold text-gray-900 mb-5">My Orders</Text>

        {/* Tabs */}
        <View className="flex-row bg-gray-100 rounded-2xl p-1">
          <TouchableOpacity
            className={`flex-1 py-3 rounded-xl ${activeTab === 'active' ? 'bg-white shadow-sm' : ''}`}
            onPress={() => setActiveTab('active')}
            activeOpacity={0.8}
          >
            <Text className={`text-center font-bold text-sm ${activeTab === 'active' ? 'text-gray-900' : 'text-gray-500'}`}>
              Active ({activeOrders.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 py-3 rounded-xl ${activeTab === 'history' ? 'bg-white shadow-sm' : ''}`}
            onPress={() => setActiveTab('history')}
            activeOpacity={0.8}
          >
            <Text className={`text-center font-bold text-sm ${activeTab === 'history' ? 'text-gray-900' : 'text-gray-500'}`}>
              History ({historyOrders.length})
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        className="flex-1 px-5"
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#8B0000" />}
        showsVerticalScrollIndicator={false}
      >
        {(activeTab === 'active' ? activeOrders : historyOrders).length === 0 ? (
          <View className="py-20 items-center">
            <Text className="text-6xl mb-4">📦</Text>
            <Text className="text-gray-500 text-base">No orders found</Text>
            <Text className="text-gray-400 text-sm mt-1">Your orders will appear here</Text>
          </View>
        ) : (
          (activeTab === 'active' ? activeOrders : historyOrders).map((order: any) => (
            <TouchableOpacity
              key={order.id}
              className="bg-white rounded-3xl p-5 mb-4 shadow-sm"
              activeOpacity={0.9}
            >
              <View className="flex-row justify-between items-start mb-4">
                <View className="flex-1">
                  <Text className="font-bold text-gray-900 text-base mb-1">Order #{order.order_number}</Text>
                  <Text className="text-gray-600 text-sm">{order.restaurant?.business_name}</Text>
                </View>
                <View className={`px-3 py-1.5 rounded-full ${getStatusColor(order.order_status)}`}>
                  <Text className="text-xs font-bold capitalize">{order.order_status.replace('_', ' ')}</Text>
                </View>
              </View>

              <View className="bg-gray-50 rounded-2xl p-4">
                <View className="flex-row justify-between items-center">
                  <View>
                    <Text className="text-gray-500 text-xs mb-1">Total Items</Text>
                    <Text className="text-gray-900 font-bold">{order.order_items?.length || 0} items</Text>
                  </View>
                  <View className="items-end">
                    <Text className="text-gray-500 text-xs mb-1">Total Amount</Text>
                    <Text className="text-primary font-bold text-lg">${order.total_amount}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
