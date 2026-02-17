import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/context/AuthContext';
import api from '@/services/api';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function RestaurantDashboardScreen() {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (user?.role === 'restaurant') {
      fetchAnalytics();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchAnalytics = async () => {
    try {
      const response = await api.get('/restaurant/analytics');
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchAnalytics();
  };

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#8B0000" />
      </View>
    );
  }

  const stats = [
    { icon: 'bag.fill', label: 'Total Orders', value: analytics?.total_orders || '0', color: 'bg-blue-50' },
    { icon: 'dollarsign.circle.fill', label: 'Revenue', value: `$${analytics?.total_revenue || '0'}`, color: 'bg-green-50' },
    { icon: 'clock.fill', label: 'Pending', value: analytics?.pending_orders || '0', color: 'bg-yellow-50' },
    { icon: 'star.fill', label: 'Rating', value: analytics?.average_rating || '0.0', color: 'bg-purple-50' },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Header */}
        <View className="px-6 py-4">
          <Text className="text-gray-600 text-sm">Welcome back,</Text>
          <Text className="text-2xl font-bold text-black">{user?.restaurant?.business_name || user?.name}</Text>
        </View>

        {/* Stats Grid */}
        <View className="px-6 py-4">
          <Text className="text-lg font-bold text-black mb-4">Today's Overview</Text>
          <View className="flex-row flex-wrap -mx-2">
            {stats.map((stat, index) => (
              <View key={index} className="w-1/2 px-2 mb-4">
                <View className={`${stat.color} rounded-2xl p-4`}>
                  <View className="w-10 h-10 bg-white rounded-full items-center justify-center mb-3">
                    <IconSymbol name={stat.icon as any} size={20} color="#8B0000" />
                  </View>
                  <Text className="text-2xl font-bold text-black">{stat.value}</Text>
                  <Text className="text-gray-600 text-sm mt-1">{stat.label}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Orders */}
        <View className="px-6 py-4">
          <Text className="text-lg font-bold text-black mb-4">Recent Orders</Text>
          {[1, 2, 3].map((item) => (
            <View key={item} className="bg-gray-50 rounded-xl p-4 mb-3">
              <View className="flex-row justify-between items-center">
                <View>
                  <Text className="font-bold text-black">Order #12345</Text>
                  <Text className="text-gray-600 text-sm mt-1">2 items • $25.00</Text>
                </View>
                <View className="bg-yellow-100 px-3 py-1 rounded-full">
                  <Text className="text-yellow-800 text-xs font-semibold">Pending</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
